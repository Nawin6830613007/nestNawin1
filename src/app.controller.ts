import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('/showname')
  getyourdamnname():string{
    return this.appService.getyourdamnname();
  }
  @Get('/json')
  getJson(){
    return this.appService.getJson();  

  }
}
