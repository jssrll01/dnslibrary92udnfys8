import math, zlib, struct
C0, C1, C2 = (59,130,246), (139,92,246), (6,182,212)
def clamp(v, a=0.0, b=1.0): return a if v < a else b if v > b else v
def mix(a, b, t): return [a[i] + (b[i]-a[i])*t for i in range(3)]
def grad(t):
    t = clamp(t)
    return mix(C0, C1, t/.5) if t < .5 else mix(C1, C2, (t-.5)/.5)
def cov(d, px): return clamp(.5 - d/px)
def sd_circle(x,y,cx,cy,r): return math.hypot(x-cx, y-cy) - r
def sd_ring(x,y,cx,cy,r,w): return abs(math.hypot(x-cx, y-cy) - r) - w/2
def sd_ell(x,y,cx,cy,rx,ry,w):
    dx, dy = x-cx, y-cy
    f = (dx/rx)**2 + (dy/ry)**2
    g = math.hypot(2*dx/(rx*rx), 2*dy/(ry*ry)) or 1e-6
    return abs(f-1)/g - w/2
def sd_seg(x,y,x1,y1,x2,y2,w):
    px, py, ex, ey = x-x1, y-y1, x2-x1, y2-y1
    h = clamp((px*ex+py*ey)/(ex*ex+ey*ey))
    return math.hypot(px-ex*h, py-ey*h) - w/2
def sd_rr(x,y,cx,cy,hw,hh,r):
    qx, qy = abs(x-cx)-hw+r, abs(y-cy)-hh+r
    return math.hypot(max(qx,0), max(qy,0)) + min(max(qx,qy),0) - r
def L(c, cv, al, col=(255,255,255)):
    k = cv*al
    if k <= 0: return
    c[0] += (col[0]-c[0])*k; c[1] += (col[1]-c[1])*k; c[2] += (col[2]-c[2])*k
NODES = [(256+110*math.cos(math.radians(a)), 216+110*math.sin(math.radians(a))) for a in (-40, 215, 100)]
def render(S, opaque, sc):
    px = 512.0/S; rows = []
    for j in range(S):
        row = bytearray()
        for i in range(S):
            x, y = (i+.5)*px, (j+.5)*px
            col = grad((x+y)/1024)
            a = 1.0 if opaque else cov(sd_rr(x,y,256,256,256,256,112), px)
            u, v, q = (x-256)/sc+256, (y-270)/sc+270, px/sc
            if 95 < v < 445 and 125 < u < 390:
                L(col, cov(sd_circle(u,v,256,216,110),q), .12)
                L(col, cov(sd_ring(u,v,256,216,110,14),q), .96)
                L(col, cov(sd_ell(u,v,256,216,48,110,10),q), .8)
                L(col, cov(sd_seg(u,v,146,216,366,216,10),q), .8)
                L(col, cov(sd_seg(u,v,161,161,351,161,8),q), .55)
                L(col, cov(sd_seg(u,v,161,271,351,271,8),q), .55)
                for nx, ny in NODES: L(col, cov(sd_circle(u,v,nx,ny,17),q), 1)
                L(col, cov(sd_rr(u,v,256,372,100,17,10),q), .95)
                L(col, cov(sd_rr(u,v,256,418,100,17,10),q), .78)
                L(col, cov(sd_circle(u,v,208,372,6),q), 1, (79,70,229))
                L(col, cov(sd_circle(u,v,208,418,6),q), 1, (79,70,229))
            row += bytes((int(col[0]), int(col[1]), int(col[2]), int(a*255)))
        rows.append(row)
    return rows
def write_png(path, S, rows):
    raw = b''.join(b'\x00' + bytes(r) for r in rows)
    def ch(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t+d) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', S, S, 8, 6, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw, 9)) + ch(b'IEND', b''))
for name, S, opaque, sc in [('icon-192.png',192,False,1.0), ('icon-512.png',512,False,1.0), ('icon-maskable-512.png',512,True,.8), ('apple-touch-icon.png',180,True,.94)]:
    write_png('public/' + name, S, render(S, opaque, sc)); print('made', name)
