import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'removenums'
})
export class RemovenumsPipe implements PipeTransform 
{

  transform(inpname: string, inpgen:string ): string
  {
    if(inpgen[0].toLowerCase()==='f')
    {
      return "Hello Miss "+ inpname;
    }
    if(inpgen[0].toLowerCase()==='m')
    {
      return "Hello MR " + inpname 
    }
    return "";
  }

}
