# copie l'interface de ../app dans www et retire ce que l'appli native fait elle-même
import os,re,shutil
d=os.path.dirname(os.path.abspath(__file__));w=d+'/www';shutil.rmtree(w,True);shutil.copytree(d+'/../app',w)
h=open(w+'/index.html',encoding='utf-8').read()
h,n=re.subn(r'<script src="https://[^"]*(?:hls|mpegts|qrcode)[^"]*"></script>\n?','',h);assert n==3,n
h=re.sub(r'<link rel="manifest"[^>]*>','',h)
assert 'window.LuvaIOS' in h
open(w+'/index.html','w',encoding='utf-8').write(h)
