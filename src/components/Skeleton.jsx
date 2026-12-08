export const Skel = ({ h = 16, w = '100%', r = 12, style }) => <div className="skel" style={{ height: h, width: w, borderRadius: r, ...style }} />
export const CardSkeletons = ({ n = 6 }) => <div className="grid">{Array.from({ length: n }, (_, i) => <Skel key={i} h={128} r={18} />)}</div>
export const PageSkeleton = () => <div className="page"><Skel h={28} w="50%" /><div style={{ height: 14 }} /><CardSkeletons /></div>
