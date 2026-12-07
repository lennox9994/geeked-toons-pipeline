import subprocess
ev=[("door",0.3,.5),("arr",1.0,.5),("pop",3.4,.5),("grunt",5.6,.5),("click",8.9,.8),("powerdown",10.4,.5),("sneeze",15.2,.5),("click",17.2,.6),
("timewarp",18.9,.5),("pop",20.5,.4),("timewarp",23.4,.5),("click",27.6,.6),("powerdown",28.0,.4),("click",30.6,.6),("sparkle",31.0,.5),("click",34.6,.6),("woof",35.4,.6),
("powerdown",37.7,.6),("zap",39.3,.6),("ding",42.6,.4),("pop",47.0,.5),("pop",49.2,.5),("mouseclick",50.1,.8)]
files=sorted(set(e[0] for e in ev))
cmd=["ffmpeg","-v","error","-y","-framerate","30","-i","rm_full/f%05d.jpg","-i","rm_vo.wav","-stream_loop","3","-i","sfx/music.mp3"]
for f in files: cmd+=["-i",f"sfx/{f}.mp3"]
idx={f:i+3 for i,f in enumerate(files)}
fc=["[1]volume=1.0[vo]","[2]volume=0.11,atrim=0:51.4,afade=t=out:st=50.4:d=1[mu]"]
cnt={}
for f,_,_ in ev: cnt[f]=cnt.get(f,0)+1
for f in files:
    n=cnt[f]; fc.append(f"[{idx[f]}]asplit={n}"+"".join(f"[{f}{k}]" for k in range(n)) if n>1 else f"[{idx[f]}]anull[{f}0]")
used={};labs=[]
for j,(f,t,v) in enumerate(ev):
    k=used.get(f,0);used[f]=k+1;ms=int(t*1000)
    fc.append(f"[{f}{k}]adelay={ms}|{ms},volume={v}[e{j}]");labs.append(f"[e{j}]")
fc.append("[vo][mu]"+"".join(labs)+f"amix=inputs={len(labs)+2}:normalize=0:duration=first,alimiter=limit=0.95[a]")
cmd+=["-filter_complex",";".join(fc),"-map","0:v","-map","[a]","-c:v","libx264","-pix_fmt","yuv420p","-crf","18","-preset","medium","-c:a","aac","-b:a","192k","-shortest","/home/user/geeked/geeked_remote_full.mp4"]
subprocess.run(cmd,check=True)
