//类装饰器扩展类的功能，比如说可以添加新的属性和方法

// 不严格的对象表示
//{} 表示一个最简单最松散的对象，代表可以有里面没有属性也可能有任意属性
//extends 表示一个泛型约束，表示T必须是一个构造函数，并且这个构造函数必须有一个新的参数，这个参数是一个数组，这个数组可以有任意类型的参数
//new(...args:any[]) 表示一个构造函数，这个构造函数必须有一个新的参数，这个参数是一个数组，这个数组可以有任意类型的参数
//new 表示一个构造函数，这个构造函数必须有一个新的参数，这个参数是一个数组，这个数组可以有任意类型的参数
//new 表示一个构造函数，这个构造函数必须有一个新的参数，这个参数是一个数组，这个数组可以有任意类型的参数
function addTimestamp<T extends { new(...args:any[]) }>(constructor:T){
  return class extends constructor{
    timestamp = new Date()
  }
}
// 两个相同名称的属性会进行合并，这样里面有有新创建的字段了
interface Document{
    timestamp:Date
}

@addTimestamp
class Document{
    constructor(public title:string){}
}
const doc = new Document('My Document')
console.log(doc.title)
console.log(doc.timestamp)
export {}
