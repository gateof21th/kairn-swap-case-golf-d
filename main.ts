import f from"fs"
let n=f.globSync("/input/*")[0],d=f.readFileSync(n)
f.writeFileSync(n.replaceAll("in","out"),d.map(b=>(b|32)-97>>>0<26?b^32:b))
