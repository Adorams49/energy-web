"""Genera los modelos del recorrido. Uso: python kit.py <salida.glb> [módulo …]"""
import sys, os, importlib; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
out, mods = sys.argv[1], sys.argv[2:] or ['vehicles', 'electric', 'town', 'telecom', 'especies']
lib.reset()
for m in mods: importlib.import_module(m).build()
lib.export(os.path.abspath(out)); print('GLB', round(os.path.getsize(out) / 1e6, 2), 'MB')
