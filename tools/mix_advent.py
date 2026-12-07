import subprocess
ev=[("crunch",0.2,.6),("crunch",0.8,.5),("rustle",1.6,.5),("creak",4.9,.7),("sparkle",6.0,.5),("grunt",8.9,.6),("pop",12.0,.4),("pop",13.7,.4),
("whoosh",16.8,.5),("whoosh",19.15,.6),("thud",20.4,.8),("moose",21.0,.5),("pop",22.2,.4),("whoosh",23.3,.4),("sizzle",25.0,.0),("wind",26.6,.5),("splash",28.0,.6),("splash",29.3,.4),
("bells",30.2,.5),("pop",32.2,.3),("boo",34.0,.7),("sparkle",36.4,.5),("ding",37.4,.4),("grunt",38.5,.5),("crickets",40.2,.5),("bells",41.7,.4),("door",42.3,.4),("pop",45.7,.4),("pop",47.6,.5),("mouseclick",48.9,.8)]
ev=[e for e in ev if e[2]>0]
files=sorted(set(e[0] for e in ev))
cmd=["ffmpeg","-v","error","-y","-framerate","30","-i","ad_full/f%05d.jpg","-i","ad_vo.wav","-stream_loop","3","-i","sfx/xmusic.mp3"]
for f in files: cmd+=["-i",f"sfx/{f}.mp3"]
idx={f:i+3 for i,f in enumerate(files)}
fc=["[1]volume=1.0[vo]","[2]volume=0.11,atrim=0:50.9,afade=t=out:st=49.9:d=1[mu]"]
cnt={}
for f,_,_ in ev: cnt[f]=cnt.get(f,0)+1
for f in files:
    n=cnt[f]; fc.append(f"[{idx[f]}]asplit={n}"+"".join(f"[{f}{k}]" for k in range(n)) if n>1 else f"[{idx[f]}]anull[{f}0]")
used={};labs=[]
for j,(f,t,v) in enumerate(ev):
    k=used.get(f,0);used[f]=k+1;ms=int(t*1000)
    fc.append(f"[{f}{k}]adelay={ms}|{ms},volume={v}[e{j}]");labs.append(f"[e{j}]")
fc.append("[vo][mu]"+"".join(labs)+f"amix=inputs={len(labs)+2}:normalize=0:duration=first,alimiter=limit=0.95[a]")
cmd+=["-filter_complex",";".join(fc),"-map","0:v","-map","[a]","-c:v","libx264","-pix_fmt","yuv420p","-crf","18","-preset","medium","-c:a","aac","-b:a","192k","-shortest","/home/user/geeked/geeked_advent_full.mp4"]
subprocess.run(cmd,check=True)
