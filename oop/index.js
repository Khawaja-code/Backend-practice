class Person{
    constructor(name,age){
        this.name=name;
        this.age=age;
        this.type="human";
    }
    talk(){
        console.log("My name is ",this.name,"I am ",this.age,"years old")
    }
    write(){
        console.log(`I am ${this.type}`)
    }
}
class Student extends Person{
    constructor(name,age){
        super(name,age)
        this.type="Student"
    }
}
class Teacher extends Person{
    constructor(name,age){
        super(name,age)
        this.type="Teacher"
    }
}
let s1=new Student("Ali",20)