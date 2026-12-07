import subprocess
ev=[("door",1.2,.6),("pop",2.0,.5),("whoosh",3.5,.3),("click",6.45,.9),("snore",7.2,.5),("pop",8.7,.5),("pop",9.5,.45),("pop",11.75,.6),
("whoosh",14.3,.35),("run",16.5,.6),("whoosh",16.5,.4),("siren",17.8,.3),("door",21.0,.5),("ding",22.3,.35),("pop",24.45,.5),("siren",25.3,.3),
("siren",27.3,.25),("jet",29.7,.45),("ding",30.5,.3),("pop",32.3,.45),("jet",34.1,.45),("pop",36.6,.5),("sob",37.9,.6),("sob",39.7,.6),
("ding",41.5,.55),("stamp",44.7,.8),("boom",45.8,.6),("boom",46.35,.6),("thud",46.9,.6),("pop",50.05,.5),("run",51.0,.25),("pop",56.6,.45),("mouseclick",58.0,.8)]
files=sorted(set(e[0] for e in ev))
cmd=["ffmpeg","-v","error","-y","-framerate","30","-i","full/f%05d.jpg","-i","vo3.wav","-stream_loop","3","-i","sfx/music.mp3"]
for f in files: cmd+=["-i",f"sfx/{f}.mp3"]
idx={f:i+3 for i,f in enumerate(files)}
fc=["[1]volume=1.0[vo]","[2]volume=0.11,atrim=0:59.6,afade=t=out:st=58.6:d=1[mu]"]
cnt={}
for f,_,_ in ev: cnt[f]=cnt.get(f,0)+1
for f in files:
    n=cnt[f]; fc.append(f"[{idx[f]}]asplit={n}"+"".join(f"[{f}{k}]" for k in range(n)) if n>1 else f"[{idx[f]}]anull[{f}0]")
used={};labs=[]
for j,(f,t,v) in enumerate(ev):
    k=used.get(f,0);used[f]=k+1;ms=int(t*1000)
    fc.append(f"[{f}{k}]adelay={ms}|{ms},volume={v}[e{j}]");labs.append(f"[e{j}]")
fc.append("[vo][mu]"+"".join(labs)+f"amix=inputs={len(labs)+2}:normalize=0:duration=first,alimiter=limit=0.95[a]")
cmd+=["-filter_complex",";".join(fc),"-map","0:v","-map","[a]","-c:v","libx264","-pix_fmt","yuv420p","-crf","18","-preset","medium","-c:a","aac","-b:a","192k","-shortest","/home/user/geeked/geeked_fridge_full.mp4"]
subprocess.run(cmd,check=True)
