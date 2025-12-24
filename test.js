var nums1 = [1,2,3,0,0,0], m = 3, nums2 = [2,5,6], n = 3

var merge = function(nums1, m, nums2, n) {
        // let numA[m];
        // let numB[n];
        var numsA = []
        var numsB = []
        var r=n+m;
        for(var i = 0; i <= m; i++){
            nums1[i] = numsA[i] 
        };
        for(var i = 0; i <= n; i++){
            nums2[i] = numsB[i] 
        };
        let numC = numsA.concat(numsB);
        

        return numC
};

console.log(merge(nums1,m,nums2,n));