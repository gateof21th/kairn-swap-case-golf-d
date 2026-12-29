import f from"fs"
let n=f.readdirSync("/input")[0]
f.writeFileSync("/output/"+n.slice(0,-3)+".out",f.readFileSync("/input/"+n).map(b=>(b|32)-97>>>0<26?b^32:b))
