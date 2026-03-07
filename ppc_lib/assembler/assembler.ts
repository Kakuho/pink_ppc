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

type InstructionDForm = {
  form: "dform",
  opcode: number,
  rt: number,
  ra: number,
  d: number
}

type InstructionXForm = {
  form: "xform",
  opcode: number,
  rt: number,
  ra: number,
  rb: number,
  func: number
}

type Instruction = InstructionDForm | InstructionXForm;

type MachineCodeBuffer = {
  opcode: number,
  itype: InstructionType,
  contents: DForm | XForm
}

type Assembler = {
  Run: () => void;
  Lbz: (rt: number, rd: number, d: number) => Instruction;
}

// but what if you want to incrementally implement the interface?
// do you just throw exceptions at every other function (so its implemented, but doesnt perfrom the correct function)?

export function CreateAssembler(): Assembler{
  return{
    Run: Run,
    Lbz: Lbz
  };
}

function Run(){
  let buffer = Lbz(0, 0, 0);
  const mw = GenMachineCode(buffer);
  console.assert(mw === 0x88_00_00_00);
  console.log(mw.toString(16));
}

function GenMachineCode(instruction: Instruction): number{
 if(instruction.form == "dform"){
   console.log("DForm instruction");
   let machine_word: number = instruction.opcode;
   machine_word <<= 5;
   machine_word |= instruction.rt;
   machine_word <<= 5;
   machine_word |= instruction.ra;
   machine_word <<= 16;
   machine_word |= instruction.d;
   return machine_word >>> 0; // required because << operator in js implicitly converts to signed
 }
 else if(instruction.form == "xform"){
   console.log("XForm instruction");
 }
}

// Fixed Point Load Instructions

function Lbz(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 34,
    rt: rt,
    ra: ra,
    d: d
  };
}

function Lbzu(rt, ra, d): Instruction{
  return {
    form: "dform",
    opcode: 35,
    rt: rt,
    ra: ra,
    d: d
  };
}

function Lbzx(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 87
  };
}

function Lbzux(rt, ra, rb): Instruction{
  return {
    form: "xform",
    opcode: 31,
    rt: rt,
    ra: ra,
    rb: rb,
    func: 119
  };
}


