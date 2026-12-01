# Monta painéis (6 colunas) com os quadros t*.jpg de uma pasta. Uso: python3 ferramentas/painel_de_quadros.py <pasta>  (a versão antiga lia "stills/")
from PIL import Image, ImageDraw
import glob,sys
fs=sorted(glob.glob('stills2/t*.jpg'),key=lambda p:float(p.split('/t')[1][:-4]))
for n in range(0,len(fs),12):
    g=fs[n:n+12]; c=Image.new('RGB',(6*370,((len(g)+5)//6)*650),'white')
    for i,p in enumerate(g):
        im=Image.open(p).resize((360,640)); ImageDraw.Draw(im).text((8,8),p.split('/')[1],fill='red'); c.paste(im,((i%6)*370,(i//6)*650))
    c.save(f'sheet{n//12}.jpg',quality=88); print('sheet',n//12)
