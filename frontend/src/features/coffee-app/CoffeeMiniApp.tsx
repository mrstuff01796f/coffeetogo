import { useMemo, useState } from 'react';
import { ArrowLeft, Coffee, MapPin, Navigation, Plus, Search, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Separator, Switch } from '../../components/ui/primitives';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, Tabs, TabsList, TabsTrigger } from '../../components/ui/overlay';
import { menu, orderHistorySeed, shops } from './data/mock';
import { MultiChoiceGroup, SingleChoiceGroup } from './components/ChoiceGroups';
import type { CartItem, MenuItem, Screen, ViewMode } from './types';
import { rub } from './utils/format';

export default function CoffeeMiniApp() {
  const [screen, setScreen] = useState<Screen>('home');
  const [viewMode, setViewMode] = useState<ViewMode>('map');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOrderEnabled, setOnlyOrderEnabled] = useState(true);
  const [selectedShop, setSelectedShop] = useState(shops[0]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>();
  const [selectedMilk, setSelectedMilk] = useState<string>();
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [supportDialogOpen, setSupportDialogOpen] = useState(false);

  const filteredShops = useMemo(() => shops.filter((shop) => {
    const target = `${shop.name} ${shop.area} ${shop.nearestMetro}`.toLowerCase();
    return (!searchQuery || target.includes(searchQuery.toLowerCase())) && (!onlyOrderEnabled || shop.orderEnabled);
  }), [searchQuery, onlyOrderEnabled]);

  const shopMenu = menu.filter((item) => item.shopId === selectedShop.id);

  const productPrice = useMemo(() => {
    if (!selectedItem) return 0;
    const size = selectedItem.sizes?.find((o) => o.label === selectedSize)?.priceDelta ?? 0;
    const milk = selectedItem.milks?.find((o) => o.label === selectedMilk)?.priceDelta ?? 0;
    const extras = selectedItem.extras?.filter((o) => selectedExtras.includes(o.label)).reduce((s, o) => s + o.priceDelta, 0) ?? 0;
    return selectedItem.price + size + milk + extras;
  }, [selectedExtras, selectedItem, selectedMilk, selectedSize]);

  const openProduct = (item: MenuItem) => {
    setSelectedItem(item);
    setSelectedSize(item.sizes?.[0]?.label);
    setSelectedMilk(item.milks?.[0]?.label);
    setSelectedExtras([]);
    setQty(1);
    setScreen('product');
  };

  return <div className="min-h-screen bg-slate-50 text-slate-900"><div className="mx-auto max-w-md p-4 space-y-4">
    <div className="sticky top-0 z-10 rounded-2xl border bg-white p-3 flex justify-between"><div><div className="font-semibold">Можно кофе</div><div className="text-xs text-slate-500">frontend-first</div></div><Button variant="outline" size="icon" onClick={() => setScreen('checkout')}><ShoppingBag className="h-4 w-4" /></Button></div>

    <AnimatePresence mode="wait">
      {screen === 'home' && <motion.div key="home" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-3">
        <Card><CardContent className="space-y-3">
          <div className="flex items-center gap-2 rounded-xl border px-3 py-2"><Search className="h-4 w-4 text-slate-400" /><Input value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} placeholder="Кофейня, район или метро" /></div>
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as ViewMode)}><TabsList className="grid grid-cols-2 rounded-xl"><TabsTrigger value="map">Карта</TabsTrigger><TabsTrigger value="list">Список</TabsTrigger></TabsList></Tabs>
          <div className="flex items-center justify-between"><span className="text-sm">Только с предзаказом</span><Switch checked={onlyOrderEnabled} onCheckedChange={setOnlyOrderEnabled} /></div>
        </CardContent></Card>
        {filteredShops.map((shop)=><Card key={shop.id}><CardContent className="space-y-2"><div className="flex justify-between"><div><div className="font-semibold">{shop.name}</div><div className="text-sm text-slate-500 inline-flex items-center gap-1"><MapPin className="h-4 w-4" />{shop.area} · <Navigation className="h-4 w-4" />{shop.nearestMetro}</div></div><Badge>{shop.orderEnabled?'Можно заказать':'Скоро'}</Badge></div><Button className="w-full" onClick={()=>{setSelectedShop(shop);setScreen('shop');}}>Открыть кофейню</Button></CardContent></Card>)}
      </motion.div>}

      {screen === 'shop' && <motion.div key="shop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-3"><Button variant="ghost" onClick={()=>setScreen('home')}><ArrowLeft className="h-4 w-4"/>Назад</Button>{shopMenu.map((item)=><Card key={item.id}><CardContent className="flex justify-between items-center"><div><div className="font-medium">{item.name}</div><div className="text-sm text-slate-500">{item.description}</div></div><Button onClick={()=>openProduct(item)}>{rub(item.price)}</Button></CardContent></Card>)}</motion.div>}

      {screen === 'product' && selectedItem && <motion.div key="product" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-3"><Button variant="ghost" onClick={()=>setScreen('shop')}><ArrowLeft className="h-4 w-4"/>Назад</Button><Card><CardHeader><CardTitle>{selectedItem.name}</CardTitle><CardDescription>{selectedItem.description}</CardDescription></CardHeader><CardContent className="space-y-4">{selectedItem.sizes && <SingleChoiceGroup title="Размер" options={selectedItem.sizes} value={selectedSize} onChange={setSelectedSize} />}{selectedItem.milks && <SingleChoiceGroup title="Молоко" options={selectedItem.milks} value={selectedMilk} onChange={setSelectedMilk} />}{selectedItem.extras && <MultiChoiceGroup title="Дополнительно" options={selectedItem.extras} value={selectedExtras} onChange={setSelectedExtras} />}<div className="flex gap-2"><Button variant="outline" onClick={()=>setQty((v)=>Math.max(1,v-1))}>-</Button><div className="px-3 py-2">{qty}</div><Button variant="outline" onClick={()=>setQty((v)=>v+1)}><Plus className="h-4 w-4"/></Button></div></CardContent></Card><Button className="w-full" onClick={()=>{setCart((prev)=>[...prev,{id:String(Date.now()),shopId:selectedShop.id,itemId:selectedItem.id,name:selectedItem.name,size:selectedSize,milk:selectedMilk,extras:selectedExtras,qty,unitPrice:productPrice}]);setScreen('checkout');}}>В корзину · {rub(productPrice*qty)}</Button></motion.div>}

      {screen === 'checkout' && <motion.div key="checkout" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="space-y-3"><Button variant="ghost" onClick={()=>setScreen('home')}><ArrowLeft className="h-4 w-4"/>Назад</Button><Card><CardHeader><CardTitle>Корзина</CardTitle></CardHeader><CardContent className="space-y-2">{cart.map((item)=><div key={item.id} className="rounded-xl border p-3"><div className="font-medium">{item.name} × {item.qty}</div><div className="text-sm text-slate-500">{[item.size,item.milk,...item.extras].filter(Boolean).join(' · ') || 'Без модификаций'}</div></div>)}<Separator /><div className="flex justify-between font-semibold"><span>К оплате</span><span>{rub(cart.reduce((s,i)=>s+i.unitPrice*i.qty,0))}</span></div></CardContent></Card><Button variant="outline" onClick={()=>setSupportDialogOpen(true)}>Поддержка</Button></motion.div>}
    </AnimatePresence>

    <Card><CardHeader><CardTitle>История</CardTitle></CardHeader><CardContent>{orderHistorySeed.map((item)=><div key={item.id} className="text-sm">{item.shop} · {item.item}</div>)}</CardContent></Card>
  </div>

  <Dialog open={supportDialogOpen}><DialogContent><DialogHeader><DialogTitle>Поддержка</DialogTitle><DialogDescription>help@mozhnokofe.app</DialogDescription></DialogHeader><Button className="w-full mt-3" onClick={()=>setSupportDialogOpen(false)}><Coffee className="h-4 w-4"/>Понятно</Button></DialogContent></Dialog>
  </div>;
}
