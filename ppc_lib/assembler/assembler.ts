const InstructionType = {
  Dform: "dform",
  Xform: "xform",
} as const;

type InstructionType = (typeof InstructionType)[keyof typeof InstructionType];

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

type Assembler = {
  Run: () => void;
  PrintMachineCode: (buffer: MachineCodeBuffer) => void;
  Lbz: (rt: number, rd: number, d: number) => MachineCodeBuffer;
}

// but what if you want to incrementally implement the interface?
// do you just throw exceptions at every other function (so its implemented, but doesnt perfrom the correct function)?

export function CreateAssembler(): Assembler{
  return{
    Run: Run,
    PrintMachineCode: PrintMachineCode,
    Lbz: Lbz
  };
}

function Run(){
  let buffer = Lbz(0, 0, 0);
  PrintMachineCode(buffer);
}

function PrintMachineCode(buffer: MachineCodeBuffer){
 if(buffer.itype == InstructionType.Dform){
   console.log("DForm instruction");
 }
 else if(buffer.itype == InstructionType.Xform){
   console.log("XForm instruction");
 }
}

function Lbz(rt, ra, d): MachineCodeBuffer{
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

const asm2 = CreateAssembler();
asm2.Run();
