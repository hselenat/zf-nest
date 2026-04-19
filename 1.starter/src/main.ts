// 导入NestFactory模块，用于创建nest应用实例
import { NestFactory } from '@nestjs/core';
// 导入根模块
import { AppModule } from './app.module';

// 定义一个异步函数，用来创建nest应用实例并启动它
async function bootstrap() {
    const app = await NestFactory.create(AppModule); // 创建应用实例
    //在底层其实使用的Express作为底层服务器
    await app.listen(3000); // 让应用实例监听3000端口
}
bootstrap(); // 启动应用
