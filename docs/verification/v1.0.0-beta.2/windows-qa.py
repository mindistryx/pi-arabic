"""Drive only the dedicated Pi QA Windows Terminal window and capture its contents."""
import ctypes as c
from ctypes import wintypes as w
from pathlib import Path
import sys
import time
from PIL import ImageGrab
from contextlib import contextmanager

u = c.windll.user32
u.SetProcessDPIAware()
callback = c.WINFUNCTYPE(w.BOOL, w.HWND, w.LPARAM)
root = Path(__file__).parent
mode, action = sys.argv[1:3]

@callback
def find(hwnd, _):
    title = c.create_unicode_buffer(1024)
    u.GetWindowTextW(hwnd, title, len(title))
    if title.value == f"Pi Arabic QA {mode}":
        windows.append(hwnd)
    return True

class Keyboard(c.Structure):
    _fields_ = [('vk', w.WORD), ('scan', w.WORD), ('flags', w.DWORD), ('time', w.DWORD), ('extra', c.c_size_t)]

class Mouse(c.Structure):
    _fields_ = [('x',w.LONG),('y',w.LONG),('data',w.DWORD),('flags',w.DWORD),('time',w.DWORD),('extra',c.c_size_t)]

class Event(c.Union):
    _fields_ = [('keyboard', Keyboard), ('mouse', Mouse)]

class Input(c.Structure):
    _fields_ = [('type', w.DWORD), ('event', Event)]


def send(vk, scan=0, flags=0):
    for f in (flags, flags | 2):
        inp = Input(1, Event(keyboard=Keyboard(vk, scan, f, 0, 0)))
        if u.SendInput(1, c.byref(inp), c.sizeof(inp)) != 1:
            raise RuntimeError('SendInput failed')


def text(value):
    encoded = value.encode('utf-16-le')
    for i in range(0, len(encoded), 2):
        send(0, int.from_bytes(encoded[i:i+2], 'little'), 4)
        time.sleep(.016)


def shot(name):
    rect = w.RECT()
    u.GetWindowRect(hwnd, c.byref(rect))
    ImageGrab.grab((rect.left + 8, rect.top, rect.right - 8, rect.bottom - 8), all_screens=True).save(root / f'{mode}-{name}.png')


def chord(*keys):
    for key in keys[:-1]: u.keybd_event(key, 0, 0, 0)
    send(keys[-1])
    for key in reversed(keys[:-1]): u.keybd_event(key, 0, 2, 0)


@contextmanager
def paste(value):
    ole = c.windll.ole32
    k = c.windll.kernel32
    k.GlobalAlloc.restype = c.c_void_p
    k.GlobalLock.argtypes = [c.c_void_p]
    k.GlobalLock.restype = c.c_void_p
    k.GlobalUnlock.argtypes = [c.c_void_p]
    u.SetClipboardData.argtypes = [w.UINT, c.c_void_p]
    ole.OleInitialize(None)
    previous = c.c_void_p()
    ole.OleGetClipboard(c.byref(previous))
    try:
        if not u.OpenClipboard(hwnd): raise RuntimeError('clipboard is busy')
        try:
            u.EmptyClipboard()
            data = (value + '\0').encode('utf-16-le')
            handle = k.GlobalAlloc(2, len(data))
            ptr = k.GlobalLock(handle)
            c.memmove(ptr, data, len(data))
            k.GlobalUnlock(handle)
            if not u.SetClipboardData(13, handle): raise RuntimeError('clipboard write failed')
        finally:
            u.CloseClipboard()
        chord(0x11, 0x10, 0x56)
        time.sleep(.45)
        yield
    finally:
        if previous.value:
            ole.OleSetClipboard(previous)
            release = c.cast(previous, c.POINTER(c.POINTER(c.c_void_p))).contents[2]
            c.WINFUNCTYPE(w.ULONG, c.c_void_p)(release)(previous)
        elif u.OpenClipboard(hwnd):
            u.EmptyClipboard()
            u.CloseClipboard()
        ole.OleUninitialize()


windows = []
u.EnumWindows(find, 0)
if len(windows) != 1:
    raise RuntimeError(f'Expected one QA window, got {windows}')
hwnd = windows[0]
u.ShowWindow(hwnd, 9)
u.MoveWindow(hwnd, 60, 45, 980, 820, True)
send(0x12)
u.SetForegroundWindow(hwnd)
time.sleep(.4)
if u.GetForegroundWindow() != hwnd:
    raise RuntimeError('QA window not foreground')
if action == 'shot':
    shot('startup')
elif action == 'drive':
    text('السَّلَامُ عَلَيْكُمْ')
    time.sleep(.3)
    shot('typed')
    if len(sys.argv) > 3 and sys.argv[3] == 'paste':
        with paste('السَّلَامُ عَلَيْكُمْ'):
            shot('pasted')
    send(0x08)
    send(0x27, flags=1)
    send(0x2e, flags=1)
    chord(0x11, 0x4a)
    with paste('استخدم Python وTypeScript لتطوير المشروع.'):
        pass
    shot('edited')
    send(0x0d)
    time.sleep(1.25)
    shot('streaming')
    time.sleep(4)
    shot('reply')
    u.MoveWindow(hwnd, 60, 45, 700, 820, True)
    time.sleep(.6)
    shot('narrow')
elif action == 'copy':
    ole = c.windll.ole32
    k = c.windll.kernel32
    ole.OleInitialize(None)
    previous = c.c_void_p()
    ole.OleGetClipboard(c.byref(previous))
    try:
        chord(0x11, 0x58)  # Pi's Copy Last Message action
        time.sleep(.7)
        if not u.OpenClipboard(hwnd): raise RuntimeError('clipboard is busy')
        try:
            u.GetClipboardData.restype = c.c_void_p
            k.GlobalLock.argtypes = [c.c_void_p]
            k.GlobalLock.restype = c.c_void_p
            k.GlobalUnlock.argtypes = [c.c_void_p]
            handle = u.GetClipboardData(13)
            if not handle: raise RuntimeError('clipboard has no Unicode text')
            ptr = k.GlobalLock(handle)
            copied = c.wstring_at(ptr)
            k.GlobalUnlock(handle)
        finally:
            u.CloseClipboard()
        assert copied.startswith('مرحبا، شلونك اليوم؟'), ascii(copied[:32])
        assert '/src/components/terminal.ts' in copied
        assert '\uFE8F' not in copied
        print('Windows clipboard copied the original logical assistant message')
    finally:
        if previous.value:
            ole.OleSetClipboard(previous)
            release = c.cast(previous, c.POINTER(c.POINTER(c.c_void_p))).contents[2]
            c.WINFUNCTYPE(w.ULONG, c.c_void_p)(release)(previous)
        ole.OleUninitialize()
elif action == 'close':
    u.PostMessageW(hwnd, 0x10, 0, 0)
else:
    raise ValueError(action)
