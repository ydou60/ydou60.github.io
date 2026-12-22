import http.server,json,urllib.parse,os
os.chdir(os.path.dirname(os.path.abspath(__file__)));B='http://localhost:8766'
class H(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
  def do_GET(self):
    u=urllib.parse.urlparse(self.path)
    if u.path.startswith('/live/') and u.path.endswith('.ts'):
      print('LIVE',flush=True);d=open('live.ts','rb').read();self.send_response(200);self.send_header('Content-Type','video/mp2t');self.end_headers();import time as _t
      try:
        for i in range(0,len(d),18800):self.wfile.write(d[i:i+18800]);_t.sleep(max(0,30*18800/len(d)*.9))
      except Exception:pass
      return
    if u.path.startswith('/movie/'):print('MOVIE',self.headers.get('Range'),flush=True);self.path='/film.mkv'
    if u.path=='/player_api.php':
      a=urllib.parse.parse_qs(u.query).get('action',[''])[0];o=[]
      if a=='' and 'username' in urllib.parse.parse_qs(u.query):
        q=urllib.parse.parse_qs(u.query);ok=q.get('password',[''])[0]=='bon'
        import time as _t
        o={'user_info':{'auth':1 if ok else 0,'status':'Active','exp_date':str(int(_t.time())+172*86400),'max_connections':'2','active_cons':'0'},'server_info':{}}
      elif a=='get_live_categories':o=[{'category_id':'1','category_name':'FRANCE FHD'},{'category_id':'2','category_name':'AFRIQUE| CAMEROUN'},{'category_id':'3','category_name':'UK| NEWS'},{'category_id':'4','category_name':'SPORT FR'}]
      elif a=='get_vod_categories':o=[{'category_id':'10','category_name':'VOD-FR| ACTION'},{'category_id':'11','category_name':'VOD-EN| DRAMA'}]
      elif a=='get_series_categories':o=[{'category_id':'20','category_name':'SERIES-FR| COMEDIE'}]
      elif a=='get_live_streams':o=[{'stream_id':12,'name':'FR: Canal Test','stream_icon':B+'/l2.png','category_id':'1'},{'stream_id':13,'name':'Douala Test','stream_icon':B+'/l3.png','category_id':'2'},{'stream_id':14,'name':'UK: News Test','stream_icon':B+'/l0.png','category_id':'3'},{'stream_id':15,'name':'CANAL+ CINEMA FHD','stream_icon':'','category_id':'1'},{'stream_id':16,'name':'BFM TV FHD','stream_icon':'','category_id':'1'},{'stream_id':17,'name':'GULLI HD','stream_icon':'','category_id':'1'},{'stream_id':18,'name':'BEIN SPORTS 1 FHD','stream_icon':'','category_id':'4'},{'stream_id':19,'name':'TF1 4K','stream_icon':'','category_id':'1'}]
      elif a=='get_vod_streams' and 'category_id=' not in self.path:
        self.send_response(500);self.end_headers();return
      elif a=='get_vod_streams':o=[{'stream_id':102,'name':'FR - Film Test (2022)','stream_icon':B+'/icon.png','category_id':'10','container_extension':'mkv','added':'1766000000'},{'stream_id':103,'name':'Drama Test (2020)','stream_icon':B+'/icon.png','category_id':'11','container_extension':'mp4','added':'1765000000'}];import urllib.parse as _u;_c=_u.parse_qs(_u.urlparse(self.path).query).get('category_id',[''])[0];o=[x for x in o if x['category_id']==_c]
      elif a=='get_series':o=[{'series_id':1,'category_id':'20','name':'Les Voisins','cover':B+'/p4.jpg','plot':'Résumé de test de la série.','rating':'7.9','genre':'Comédie','episode_run_time':'26'}]
      elif a=='get_short_epg':
        import time as _t,base64 as _b;n=int(_t.time())
        o={'epg_listings':[{'title':_b.b64encode('Journal de test'.encode()).decode(),'start_timestamp':str(n-1200),'stop_timestamp':str(n+600)},{'title':_b.b64encode('Film du soir'.encode()).decode(),'start_timestamp':str(n+600),'stop_timestamp':str(n+6000)}]}
      elif a=='get_vod_info':o={'info':{'plot':'Un résumé de test pour vérifier l\'affichage de la fiche du film dans Luva Player.','rating':'8.2','genre':'Aventure, Drame','duration':'01:52:00','releasedate':'2021-05-03','director':'Réalisateur Test','cast':'Acteur Un, Actrice Deux, Acteur Trois','backdrop_path':[B+'/p5.jpg'],'movie_image':B+'/p0.jpg','youtube_trailer':'abcdEFGH123'}}
      if a=='get_series_info':o={'info':{'youtube_trailer':'abcdEFGH124','backdrop_path':[B+'/p1.jpg']},'episodes':{'1':[{'id':str(200+i),'episode_num':i,'container_extension':'mp4','title':'FR| Garfield - S01E%02d - Un titre d\'épisode assez long numéro %d'%(i,i),'info':{'plot':'Un long résumé de test pour vérifier que le texte reste propre sur deux lignes maximum sans déborder sur les autres épisodes de la liste, numéro %d.'%i,'duration':'00:2%d:00'%(i%10),'movie_image':B+'/p%d.jpg'%(i%6)}} for i in range(1,9)]}}
      b=json.dumps(o).encode();self.send_response(200);self.send_header('Content-Type','application/json');self.end_headers();self.wfile.write(b);return
    return super().do_GET()
http.server.ThreadingHTTPServer(('',8766),H).serve_forever()
