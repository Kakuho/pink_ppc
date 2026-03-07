enum InstructionType{
  Dform,
  Xform
}

type DForm = {
  rt: number,
  ra: number,
  d: number
}

type XForm = {
  rt: number,
  ra: number,
  rb: number,
  func: number
}

type MachineCodeBuffer = {
  opcode: number,
  itype: InstructionType,
  contents: DForm | XForm
}

interface IAssembler{
  Lbz(rt, ra, d): MachineCodeBuffer;
}

// but what if you want to incrementally implement the interface?
// do you just throw exceptions at every other function (so its implemented, but doesnt perfrom the correct function)?

export class Assembler{
  Run(){
    let buffer = Assembler.Lbz(0, 0, 0);
  }

  PrintMachineCode(buffer: MachineCodeBuffer){
   if(buffer.itype == InstructionType.Dform){
     console.log("DForm instruction");
   }
   else if(buffer.itype == InstructionType.Xform){
     console.log("XForm instruction");
   }
  }

  static Lbz(rt, ra, d): MachineCodeBuffer{
    return {
      opcode: 34,
      itype: InstructionType.Dform,
      contents:{
        rt: rt,
        ra: ra,
        d: d
      }
    }
  }
}


