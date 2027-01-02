console.log("Hellow Batch Gamma!")

let value1 = 100
value1 = 500

const value2 = 200

const ages = [4, 55, 20, 10, 17, 11, 99, 65, 23, 6, 13, 2, 44, 22, 67]

const totalValues = ages.length

// totalChild = age jodi 10 er niche hoy
// totalTeen = age jodi 10 er same othoba boro hoy and 18 er niche
// totalAdult = baki shob


// age-1 = 4 (child)
// age-2 = 55 (adult)
// age-4 = 10 (teen)

// let totalChild = 0
// let totalTeen = 0
// let totalAdult = 0

for (let i = 0; i <= ages.length - 1; i++) {
    if (ages[i] < 10) {
        console.log("age-" + (i + 1) + " = " + ages[i] + " (child)")
    } else if (ages[i] >= 10 && ages[i] < 18) {
        console.log("age-" + (i + 1) + " = " + ages[i] + " (teen)")
    } else {
        console.log("age-" + (i + 1) + " = " + ages[i] + " (adult)")
    }

}

// console.log(totalChild)
// console.log(totalTeen)
// console.log(totalAdult)

const student = {
    name: "Student A",
    id: 6465,
    department: "CSE",
    address: {
        district: "Khulna",
        roadNo: "85 Outer Bypass",
    }
}

const students = [
    { name: "Student A", id: 465 },
    { name: "Student B", id: 634564 }
]

console.log(students[1].id);

// function sum(a = 0, b, c = 0){
//     const result = a+b+c
//     return result
// }

const sum =(a = 0, b, c = 0)=>{
    const result = a+b+c
    return result
}

console.log(sum(4, 5))








