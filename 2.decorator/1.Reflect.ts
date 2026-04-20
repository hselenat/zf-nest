interface Obj {
    a: number;
    b: string
}
const obj: Obj = { a: 1, b: 'hello' }

console.log(Reflect.get(obj, 'a'))

Reflect.set(obj, 'b', 'hi')
console.log(obj.b)
//deleteProperty 删除对象的属性
//has 判断对象是否具有某个属性
//defineProperty 定义对象的属性
//apply Function 调用函数
//construct 构造函数
//getPrototypeOf setPrototypeOf  Object 获取和设置对象的原型
//Object Function 获取和设置对象的属性
