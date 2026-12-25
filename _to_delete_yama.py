import json
def oku(f): return open(f,encoding='utf-8').read().replace('\r\n','\n')
def yaz(f,s): open(f,'w',encoding='utf-8',newline='').write(s)
def d(s,a,b): assert a in s,a; return s.replace(a,b,1)
s=oku('ayarlar.js'); i=s.index('window.AYAR'); A=json.loads(s[s.index('{',i):].rstrip().rstrip(';'))
A["analiz"]={"cloudflareKodu":""}
yaz('ayarlar.js',s[:i]+"window.AYAR = "+json.dumps(A,ensure_ascii=False,indent=2)+";\n")
s=oku('ortak.js')
if 'cloudflareinsights' not in s:
    s+='''
/* Ziyaretçi istatistiği: Cloudflare Web Analytics (çerezsiz). Kod boşsa hiçbir şey yüklenmez. */
if (/^[a-f0-9]{32}$/i.test(A.analiz?.cloudflareKodu || "")) {
  const b = document.createElement("script"); b.defer = true; b.src = "https://static.cloudflareinsights.com/beacon.min.js";
  b.dataset.cfBeacon = JSON.stringify({ token: A.analiz.cloudflareKodu }); document.head.append(b);
}
'''
    yaz('ortak.js',s)
s=oku('duzenle.html'); yaz('duzenle.html',d(s,'const AD = {','const AD = {analiz:"İstatistik",cloudflareKodu:"Cloudflare Web Analytics kodu (32 karakter, boşsa kapalı)",'))
s=oku('yasal.js')
yaz('yasal.js',d(s,'["Web sitesi", "[Barındırma sağlayıcısının tuttuğu erişim kayıtlarını yazın.]"]','["Web sitesi ve istatistik", "Site ziyaretlerini saymak için Cloudflare Web Analytics kullanılır. [Cloudflare\'in çerez kullanmadığını ve kişisel veri toplamadığını resmi belgesinden doğrulayıp yazın.] Barındırma sağlayıcısı erişim kayıtlarını tutabilir. [Süreyi yazın.]"]'))
print("yama ok")
