# Sterowanie otwartym Blenderem: gdy zmieni sie swiat/zadanie.py, wykona go w otwartym oknie.
import bpy, os, time, traceback, math

BASE = os.path.dirname(os.path.abspath(__file__))
ZAD = os.path.join(BASE, 'zadanie.py')
LOG = os.path.join(BASE, 'log.txt')
_stan = {'m': None, 'start': False, 'g': {'__name__': '__main__', '__file__': ZAD}}


def _widok():
    for w in bpy.context.window_manager.windows:
        for a in w.screen.areas:
            if a.type == 'VIEW_3D':
                try:
                    sp = a.spaces.active
                    sp.shading.type = 'SOLID'
                    sp.shading.color_type = 'MATERIAL'
                    sp.shading.light = 'STUDIO'
                    sp.shading.show_shadows = False
                    sp.shading.show_cavity = False
                    sp.overlay.show_floor = False
                except Exception as _e:
                    open(LOG, 'a', encoding='utf-8').write('\nWIDOK BLAD %r' % _e)
            a.tag_redraw()


def _uruchom():
    try:
        kod = open(ZAD, encoding='utf-8').read()
        exec(compile(kod, ZAD, 'exec'), _stan['g'])
        wynik = 'OK\n' + str(_stan['g'].get('swiat_log', ''))
    except Exception:
        wynik = 'BLAD\n' + traceback.format_exc()
    open(LOG, 'w', encoding='utf-8').write(wynik)
    _widok()


def _petla():
    try:
        m = os.path.getmtime(ZAD)
    except OSError:
        return 0.4
    if not _stan['start']:
        _stan['start'] = True
        _stan['m'] = m
        time.sleep(0.1)
        _uruchom()
        return 0.4
    if m != _stan['m']:
        _stan['m'] = m
        time.sleep(0.15)
        _uruchom()
    return 0.4


bpy.app.timers.register(_petla, first_interval=0.5, persistent=True)
