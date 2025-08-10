import React, { useMemo, useState } from "react";
import { Battery, BookOpen, Boxes, ChartBar, CheckCircle2, ChevronRight, FileText, Megaphone, PlayCircle, Search, ShieldCheck, Target, Trophy, Users, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const modules = [
  { id: "intro", icon: <BookOpen className="w-5 h-5" />, title: "ภาพรวมตลาด TT และบทบาทเซลส์", minutes: 6, bullets: [
    "TT = ช่องทางหลักของถ่านพานาโซนิค (Coverage > 40k ร้าน)",
    "KPI สำคัญ: Invoice, SKU/Invoice, Drop size, Active shop, Coverage",
    "เป้าหมายของเรา: เพิ่มการซื้อถี่ขึ้น + เพิ่มมูลค่าต่อบิล + ขยาย SKU",
  ]},
  { id: "product", icon: <Boxes className="w-5 h-5" />, title: "ความรู้สินค้า: R6GT / R03GT / Alkaline / Mini Pack / Torch", minutes: 10, bullets: [
    "R6GT (AA) & R03GT (AAA): กลุ่มราคาประหยัด ขายหมุนเร็วในร้านพลาสติกช็อป",
    "Alkaline: พรีเมียม ใช้นานกว่า 2–3 เท่า – ดันคู่กับของเล่น/ไฟฉาย",
    "Mini Pack / Combo Pack: ทำให้หยิบง่าย เพิ่ม SKU/Invoice",
  ]},
  { id: "talk", icon: <PlayCircle className="w-5 h-5" />, title: "Sales Talk & Objection Handling", minutes: 8, bullets: [
    "ราคาแพงกว่า 20–50% → ขายคุณค่า: ไม่รั่ว ไม่คืนของ ลูกค้าเชื่อมั่น",
    "ร้านใหม่ → เสนอ Starter Pack + POSM + ตั้งหน้าร้าน",
    "เพิ่ม SKU → ใช้ Checklist: R6 + R03 + Alkaline + Mini Pack",
  ]},
  { id: "execution", icon: <Target className="w-5 h-5" />, title: "วิธีทำงานหน้าร้าน (Outlet Execution)", minutes: 9, bullets: [
    "ก่อนเข้า: ดูประวัติร้านใน Panabatt, เตรียมโปร/สื่อ",
    "ในร้าน: ตรวจสต๊อก, ตั้ง Display, เจรจา Shelf, ปิดออเดอร์ ≥ 3 SKU",
    "หลังออก: ถ่ายรูป, บันทึกผล, นัดติดตามใน 14–30 วัน",
  ]},
  { id: "promo", icon: <Megaphone className="w-5 h-5" />, title: "Promotion & POSM Playbook (สู้คู่แข่ง Local)", minutes: 7, bullets: [
    "Tactical Promo ในร้านพลาสติกช็อป: ซื้อครบ 1,000 บาท แถมไฟฉาย",
    "Display Contest / Shelf Highlight: แย่งตำแหน่งชั้นวาง",
    "Comparison POP: ราคาถูกกว่าจริงแต่เสี่ยงคืนของ – เลือกคุณภาพญี่ปุ่น",
  ]},
];
const kpis = [
  { name: "Invoice/Van/Day", target: 10.3, unit: "บิล" },
  { name: "SKU per invoice", target: 2.08, unit: "SKU" },
  { name: "Drop size", target: 7135, unit: "THB" },
  { name: "Active shop", target: 15737, unit: "ร้าน" },
  { name: "Customer coverage", target: 40502, unit: "ร้าน" },
];
const battleCards = [
  { brand: "Local cheap (Patriot/TSM/ม้าขาว/China make)", claims: ["ราคาถูกกว่า 20–50%", "ให้มาร์จิ้นสูง"],
    counter: ["ย้ำความคุ้มค่า: ไม่รั่ว ไม่คืนของ – ร้านไม่เสียชื่อ",
              "โปรเฉพาะร้านพลาสติกช็อป: ซื้อครบ 3 SKU ได้ POP set",
              "สลับขายแบบ Combo (R6 + R03 + Mini/Alkaline) เพิ่มกำไรต่อบิล"]},
];

function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-medium border border-emerald-200">
    <CheckCircle2 className="w-3 h-3" /> {children}
  </span>;
}

export default function Page() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() =>
    modules.filter(m => (m.title + m.bullets.join(" ")).toLowerCase().includes(query.toLowerCase())), [query]);

  const [ans, setAns] = useState<string | null>(null);
  const correct = "skui";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white text-slate-800">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/70 border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Battery className="w-6 h-6 text-emerald-600" />
            <h1 className="text-xl md:text-2xl font-bold">Panasonic Battery – TT Sales Learning</h1>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">FY2025 Toolkit</Badge>
            <Badge className="bg-emerald-600">Panabatt Ready</Badge>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">ศูนย์การเรียนรู้การขายถ่านพานาโซนิค (TT)</h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            รวมทุกอย่างที่ทีมขายต้องใช้: ความรู้สินค้า, Sales Talk, วิธีชนะร้านพลาสติกช็อป,
            แผนโปรโมชัน และ KPI ที่ต้องทำให้ได้ – ทั้งหมดบนหน้าเดียว ใช้งานง่ายบนมือถือ
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Pill>ไม่รั่ว ไม่คืนของ</Pill>
            <Pill>ดัน Alkaline + Mini Pack</Pill>
            <Pill>เพิ่ม SKU/Invoice</Pill>
          </div>
          <div className="mt-6 flex gap-3">
            <Button className="bg-emerald-600 hover:bg-emerald-700">เริ่มเรียน</Button>
            <Button variant="outline"><FileText className="w-4 h-4 mr-2"/>ดาวน์โหลด Sales Talk (PDF)</Button>
          </div>
        </div>
        <Card className="shadow-lg border-emerald-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-emerald-600"/>KPI เป้าหมาย FY2025</CardTitle>
            <CardDescription>โฟกัสตัวเลขที่ขับเคลื่อนยอดขายจริง</CardDescription>
          </CardHeader>
          <CardContent className="grid sm:grid-cols-2 gap-4">
            {kpis.map((k) => (
              <div key={k.name} className="p-3 rounded-xl border bg-white">
                <div className="text-xs uppercase tracking-wide text-slate-500">{k.name}</div>
                <div className="text-2xl font-bold mt-1">{k.target.toLocaleString()} <span className="text-sm font-medium text-slate-500">{k.unit}</span></div>
                <Progress value={80} className="mt-2"/>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-10">
        <div className="flex items-center gap-2 mb-4">
          <Search className="w-4 h-4 text-slate-500"/>
          <Input placeholder="ค้นหาเนื้อหา/สคริปต์ เช่น Alkaline, Plastic shop, Bundle" value={query} onChange={(e)=>setQuery(e.target.value)} />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((m) => (
            <Card key={m.id} className="border hover:shadow-md transition">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">{m.icon}<span>{m.title}</span></CardTitle>
                  <Badge variant="outline" className="rounded-full">{m.minutes} นาที</Badge>
                </div>
                <CardDescription>สรุปจุดสำคัญใช้คุยหน้างานได้ทันที</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  {m.bullets.map((b,i)=> <li key={i}>{b}</li>)}
                </ul>
                <Button className="mt-4 w-full">ดูบทเรียน <ChevronRight className="w-4 h-4 ml-1"/></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-12">
        <Card className="border-amber-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Trophy className="w-5 h-5 text-amber-600"/>Sales Battle Card – ชนะร้านพลาสติกช็อป</CardTitle>
            <CardDescription>วิธีตอบโต้คู่แข่งราคาถูก และดัน Panasonic ให้ชนะบนชั้นวาง</CardDescription>
          </CardHeader>
          <CardContent>
            {battleCards.map((b, idx) => (
              <div key={idx} className="grid md:grid-cols-2 gap-6">
                <div className="p-4 rounded-xl border bg-white">
                  <div className="text-xs uppercase text-slate-500">คู่แข่ง</div>
                  <div className="font-semibold mt-1">{b.brand}</div>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    {b.claims.map((c,i)=> <li key={i}>{c}</li>)}
                  </ul>
                </div>
                <div className="p-4 rounded-xl border bg-emerald-50">
                  <div className="text-xs uppercase text-emerald-700">วิธีชนะ</div>
                  <ul className="list-disc pl-5 mt-2 space-y-1 text-emerald-800">
                    {b.counter.map((c,i)=> <li key={i}>{c}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-16">
        <Tabs defaultValue="talk">
          <TabsList className="grid md:grid-cols-4 w-full">
            <TabsTrigger value="talk"><Users className="w-4 h-4 mr-2"/>Sales Talk</TabsTrigger>
            <TabsTrigger value="promo"><Megaphone className="w-4 h-4 mr-2"/>Promotion</TabsTrigger>
            <TabsTrigger value="posm"><Wand2 className="w-4 h-4 mr-2"/>POSM & Display</TabsTrigger>
            <TabsTrigger value="kpi"><ChartBar className="w-4 h-4 mr-2"/>KPI</TabsTrigger>
          </TabsList>

          <TabsContent value="talk" className="mt-4">
            <Accordion type="single" collapsible>
              <AccordionItem value="a1">
                <AccordionTrigger>ร้านขายคู่แข่งราคาถูก</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>“พี่ครับ ของถูกอาจขายง่าย แต่ถ้าเสีย ลูกค้าจะโทษร้านครับ – Panasonic ไม่รั่ว ไม่คืนของ ลูกค้าจำร้านพี่ว่าคุณภาพดี”</li>
                    <li>“เพิ่มอีกนิดได้แบรนด์ที่ลูกค้าไว้ใจ ใช้นานกว่า 2–3 เท่า”</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="a2">
                <AccordionTrigger>ร้านใหม่/ยังไม่เคยขาย</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>“เริ่มด้วย Starter Pack เบา ๆ ก่อนครับ ผมให้ POSM+ตั้งหน้าร้านให้ฟรี”</li>
                    <li>“ให้ครบ 3 SKU – R6, R03, Alkaline – เพื่อจับทุกความต้องการ”</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="a3">
                <AccordionTrigger>เพิ่ม SKU/Invoice & Drop size</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>“เติม Mini Pack วางหน้าแคชเชียร์ หมุนเร็ว กำไรงาม”</li>
                    <li>“ครบ 1,000 บาท ผมแถมไฟฉาย + ป้ายร้านให้ครับ”</li>
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>

          <TabsContent value="promo" className="mt-4">
            <ul className="list-disc pl-5 space-y-1">
              <li>Bundle: R6 + R03 + Mini Pack (แพ็กคู่ราคาพิเศษ)</li>
              <li>ซื้อครบ 1,000 บาท: แถมไฟฉาย / POP set</li>
              <li>แคมเปญแลกของสะสมซอง – กลับมาซื้อซ้ำที่ร้านเดิม</li>
            </ul>
          </TabsContent>

          <TabsContent value="posm" className="mt-4">
            <ul className="list-disc pl-5 space-y-1">
              <li>Shelf Highlight: ป้าย “แบรนด์ญี่ปุ่น – ใช้นานกว่า”</li>
              <li>Display Stand เงื่อนไข: วาง ≥ 3 SKU ต่อเนื่อง 3 เดือน</li>
              <li>Corner ใกล้แคชเชียร์: วางคู่ไฟฉาย/ของเล่น เพื่อกระตุ้นหยิบ</li>
            </ul>
          </TabsContent>

          <TabsContent value="kpi" className="mt-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Card>
                <CardHeader><CardTitle>Field KPI ที่ต้องทำให้ได้</CardTitle></CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>เข้าเยี่ยม ≥ 5 ร้าน/วัน</li>
                    <li>Invoice/Van/Day ≥ 5 (ขั้นต่ำภาคสนาม)</li>
                    <li>SKU/Invoice ≥ 2.5 | Drop size ≥ 7,000 THB</li>
                    <li>เปิดร้านใหม่ ≥ 5 ร้าน/เซลส์/เดือน</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Quick Quiz</CardTitle><CardDescription>ข้อไหนสำคัญสุดในการเพิ่มกำไรต่อบิล?</CardDescription></CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-2">
                    <Button onClick={()=>setAns("price")} variant={ans==="price"?"default":"outline"}>ลดราคาให้ถูกกว่าเสมอ</Button>
                    <Button onClick={()=>setAns("skui")} variant={ans==="skui"?"default":"outline"}>เพิ่ม SKU ต่อบิล + ทำ Bundle</Button>
                    <Button onClick={()=>setAns("wait")} variant={ans==="wait"?"default":"outline"}>รอให้ลูกค้าขอเอง</Button>
                    {ans && (<div className={`mt-2 text-sm ${ans===correct?"text-emerald-700":"text-rose-700"}`}>
                      {ans===correct ? "ถูกต้อง! เพิ่ม SKU/Invoice + Bundle ทำให้มูลค่าต่อบิลสูงขึ้นและคุ้มค่าการเข้าเยี่ยม" : "ยังไม่ใช่ ลองคิดถึงการเพิ่มมูลค่าบิลด้วยการขายครบชุดแทนการลดราคา"}
                    </div>)}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <footer className="border-t bg-white/60">
        <div className="max-w-6xl mx-auto p-6 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2"><Battery className="w-4 h-4"/> Panasonic Energy – TT Sales Academy</div>
          <div className="flex items-center gap-2">
            <span className="opacity-80">เนื้อหาพร้อมใช้งานภาคสนาม • อัปเดตล่าสุด</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
