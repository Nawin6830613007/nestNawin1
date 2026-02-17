import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'PETH HUADOR';
  }
  getyourdamnname():string{
    return "Nawin Benjamins";
  }
  getJson():object{
    return {
      name:'Nawin',
      lastname: 'Benjamins',
      age:21
    }
  }
}
