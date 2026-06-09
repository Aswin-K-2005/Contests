let multi=[[1,2,3,4], [5,6,7,8], [10,4,2,1], [1], [-10, 8]];

let sum=0;
let all=[]

for(let i=0;i<multi.length;i++){
    sum=0;
    for(let j=0;j<multi[i].length;j++){
        sum=sum+multi[i][j];
    }
    if(sum<0){
        all.push(0);
    }
    else{
    all.push(sum);
    }
}
console.log(all)
