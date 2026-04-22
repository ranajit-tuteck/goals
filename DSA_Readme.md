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

 ### Fibonacci problem with memoization DP solution (Top down)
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
 ## time complexity of O(n) and space complexity O(n)


 ### Fibonacci problem with DP array solution(bottom up)
 function fibonacci(n){
    if(n<=1){
        return n
    }
    const fib=new Array(n+1);
    fib[0]=0
    fib[1]=1
    for(let i=2;i<=n;i++){
        fib[i]=fib[i-1]+fib[i-2]
    }
    return fib[n]
 }
 console.log(fibonacci(10))
 ## time complexity of O(n) and space complexity O(n)

 ### Fibonacci problem with DP array solution(bottom up) with Space Optimization
 function fibonacci(n){
    if(n<=1){
        return n
    }
    prev2=0
    prev1=1
    let result
    for(let i=2;i<=n;i++){
        result=prev2+prev1
        prev2=prev1
        prev1=result
    }
    return result
 }
 console.log(fibonacci(10))
 ## time complexity of O(n) and space complexity O(1)
