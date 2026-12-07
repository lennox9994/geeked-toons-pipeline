import json,urllib.request,base64,numpy as np,wave,subprocess,sys
src,pre=sys.argv[1],sys.argv[2]
txt=open(src).read().strip()
body={"text":txt,"model_id":"eleven_multilingual_v2","voice_settings":{"stability":0.3,"similarity_boost":0.8,"style":0.4,"speed":1.15}}
r=urllib.request.Request("https://api.elevenlabs.io/v1/text-to-speech/bIHbv24MWmeRgasZH58o/with-timestamps",data=json.dumps(body).encode(),headers={"xi-api-key":"dummy","Content-Type":"application/json"})
d=json.load(urllib.request.urlopen(r))
open(pre+'_vo.mp3','wb').write(base64.b64decode(d['audio_base64']))
a=d['alignment'];ch,st,en=a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']
words=[];cur='';s=None
for c,b,e in zip(ch,st,en):
    if c.isspace():
        if cur: words.append([cur,s,pe]);cur=''
        continue
    if not cur: s=b
    cur+=c;pe=e
if cur: words.append([cur,s,pe])
subprocess.run(["ffmpeg","-v","error","-y","-i",pre+"_vo.mp3","-ac","1","-ar","44100",pre+"_vo44.wav"],check=True)
w=wave.open(pre+'_vo44.wav');sr=44100;au=np.frombuffer(w.readframes(w.getnframes()),np.int16)
keep=0.3;shift=0;cur=0;pieces=[];nw=[]
for i,(t,s0,e) in enumerate(words):
    nw.append([t,s0-shift,e-shift])
    if i+1<len(words):
        gap=words[i+1][1]-e
        if gap>keep+0.05:
            cf=e+keep/2;ct=words[i+1][1]-keep/2;pieces.append((cur,cf));cur=ct;shift+=ct-cf
pieces.append((cur,len(au)/sr))
b=np.concatenate([au[int(x*sr):int(y*sr)] for x,y in pieces])
o=wave.open(pre+'_vo.wav','wb');o.setnchannels(1);o.setsampwidth(2);o.setframerate(sr);o.writeframes(b.tobytes());o.close()
json.dump(nw,open(pre+'_words.json','w'))
f=b.astype(np.float32)/32768;n=sr//30
json.dump([round(float(np.sqrt(np.mean(f[i:i+n]**2))),4) for i in range(0,len(f),n)],open(pre+'_env.json','w'))
print(pre,len(b)/sr);print(' '.join(f"{t}@{s:.1f}" for t,s,e in nw))
