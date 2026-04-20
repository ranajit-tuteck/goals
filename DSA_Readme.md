1) Tabulation way -> Bottom up
2) Memoization way -> Top down 

## Fibonacchi Series
 f(n){
    if(n<=1){
        return n
    }
    return f(n-1)+f(n-2)
 }

 0 1 1 2 3 5 8 13 21..............

 ### Fibonacci problem with memoization DP solution
 function fibonacci(n,memo={}){
    console.log("memo",memo,"n",n)
    if(n<=1){
        return n
    }
    if(memo[n]){
        return memo[n]
    }
    //store the value of 
    memo[n]=fibonacci(n-1,memo)+fibonacci(n-2,memo)
    return memo[n]
}
console.log(fibonacci(10))