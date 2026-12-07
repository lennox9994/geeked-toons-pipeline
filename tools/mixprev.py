import subprocess,json,sys
EV={'a':[("sneeze",2.3,.8),("whoosh",2.8,.4),("samba",3.8,.6),("pop",4.0,.4),("sneeze",6.75,.8),("wind",7.1,.6),("pop",8.3,.4)],
'b':[("ring",0.0,.5),("pop",2.3,.4),("pop",2.6,.4),("whoosh",3.0,.4),("ding",3.1,.4),("stomp",5.5,.6),("ring",5.6,.5),("stomp",7.2,.5)],
'c':[("pop",2.05,.6),("zap",2.6,.6),("powerup",3.0,.6),("whoosh",4.5,.5),("pigeon",5.8,.6),("ding",7.0,.5)],
'd':[("notif",1.5,.6),("doorbell",2.8,.5),("trumpet",3.35,.8),("pop",4.4,.4),("snore",5.4,.5),("pop",6.7,.4)],
'e':[("dryer",1.2,.7),("boom",2.9,.7),("whoosh",2.9,.5),("thud",6.0,.6),("goat",7.6,.8)]}
for x,ev in EV.items():
    w=json.load(open(f'prev/{x}_words.json'));dur=w[-1][2]+1.1
    files=sorted(set(e[0] for e in ev));cmd=["ffmpeg","-v","error","-y","-framerate","30","-i",f"pv_full_{x}/f%05d.jpg","-i",f"prev/{x}_vo.wav","-stream_loop","1","-i","sfx/music.mp3"]
    for f in files: cmd+=["-i",f"sfx/{f}.mp3"]
    idx={f:i+3 for i,f in enumerate(files)};cnt={}
    for f,_,_ in ev: cnt[f]=cnt.get(f,0)+1
    fc=["[1]volume=1.0,apad[vo]",f"[2]volume=0.11,atrim=0:{dur:.2f},afade=t=out:st={dur-0.8:.2f}:d=0.8[mu]"]
    for f in files:
        n=cnt[f];fc.append(f"[{idx[f]}]asplit={n}"+"".join(f"[{f}{k}]" for k in range(n)) if n>1 else f"[{idx[f]}]anull[{f}0]")
    used={};labs=[]
    for j,(f,t,v) in enumerate(ev):
        k=used.get(f,0);used[f]=k+1;ms=int(t*1000);fc.append(f"[{f}{k}]adelay={ms}|{ms},volume={v}[e{j}]");labs.append(f"[e{j}]")
    fc.append("[mu][vo]"+"".join(labs)+f"amix=inputs={len(labs)+2}:normalize=0:duration=first,alimiter=limit=0.95[a]")
    cmd+=["-filter_complex",";".join(fc),"-map","0:v","-map","[a]","-c:v","libx264","-profile:v","high","-pix_fmt","yuv420p","-crf","21","-preset","medium","-c:a","aac","-b:a","160k","-movflags","+faststart","-shortest",f"/home/user/geeked/preview_{x}.mp4"]
    subprocess.run(cmd,check=True);print(x,'ok')
