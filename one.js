    function revers(arg) {
        // let rvs = []
        // for (let index = ((arg.length)-1); index >= 0; index--) {
        //     rvs.push(arg[index])
        // }
        // return rvs

        let first = 0 
        let last = arg.length-1 
        // console.log(last);
        while (first < last) {
            let temp = arg[first]
            arg[first] = arg[last]
            arg[last] = temp
            
            first++
            last--
        }
        return arg
    }
    const arr = [1,2,3,4,5]
    console.log(revers(arr));
