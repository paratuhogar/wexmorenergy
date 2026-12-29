        const PRODUCTS = [ ...window.hbp,
            {id:'longi-x10-670', category:'panels', brand:'LONGi', model:'Hi-MO X10 Scientist', specs:['Hasta 670 W','24,8 % eficiencia','HPBC 2.0'], pack:'Pallet de referencia: 36 módulos', fill:0.1684, step:36, image:'/assets/products/longi-x10-original.webp', visual:'photo'},
            {id:'longi-x10-560', category:'panels', brand:'LONGi', model:'Hi-MO X10 Light Design', specs:['535–560 W','7,2 kg/m²','HPBC 2.0'], pack:'Pallet de referencia: 36 módulos', fill:0.155, step:36, image:'/assets/products/longi-x10-original.webp', visual:'photo'},
            {id:'longi-himo7-620', category:'panels', brand:'LONGi', model:'Hi-MO 7 LR7', specs:['585–620 W','Bifacial','N-type HPDC'], pack:'Pallet de referencia: 36 módulos', fill:0.1684, step:36, image:'/assets/products/longi-x10-original.webp', visual:'photo'},
            {id:'trina-vertex-720', category:'panels', brand:'Trina Solar', model:'Vertex N 720 W', specs:['Hasta 720 W','N-type TOPCon','Bifacial dual glass'], pack:'Pallet de referencia: 33 módulos', fill:0.1684, step:33, image:'/assets/products/trina-vertex-n-original.webp', visual:'photo'},
            {id:'trina-vertex-625', category:'panels', brand:'Trina Solar', model:'Vertex N 625 W', specs:['Hasta 625 W','N-type TOPCon','Alta bifacialidad'], pack:'Pallet de referencia: 36 módulos', fill:0.165, step:36, image:'/assets/products/trina-vertex-n-original.webp', visual:'photo'},
            {id:'trina-vertexs-455', category:'panels', brand:'Trina Solar', model:'Vertex S+ NEG9R.28', specs:['430–455 W','N-type i-TOPCon','Doble vidrio'], pack:'Pallet de referencia: 36 módulos', fill:0.145, step:36, image:'/assets/products/trina-vertex-n-original.webp', visual:'photo'},

            {id:'deye-6k-lv', category:'inverters', brand:'Deye', model:'SUN-6K-SG01LP1', specs:['6 kW','Monofásico','Batería 48 V'], pack:'Pallet estimado: 16 unidades', fill:0.22, step:16, image:'/assets/products/deye-50kw-premium.webp', visual:'cutout'},
            {id:'deye-12k-lv', category:'inverters', brand:'Deye', model:'SUN-12K-SG02LP1', specs:['12 kW','Monofásico split phase','Batería LV'], pack:'Pallet estimado: 12 unidades', fill:0.3, step:12, image:'/assets/products/deye-50kw-premium.webp', visual:'cutout'},
            {id:'deye-20k-3p', category:'inverters', brand:'Deye', model:'SUN-20K-SG05LP3', specs:['20 kW','Trifásico','Híbrido LV'], pack:'Pallet estimado: 8 unidades', fill:0.44, step:8, image:'/assets/products/deye-50kw-premium.webp', visual:'cutout'},
            {id:'deye-50k-hv', category:'inverters', brand:'Deye', model:'SUN-50K-SG01HP3', specs:['50 kW','Trifásico HV','4 MPPT'], pack:'Pallet estimado: 6 unidades', fill:0.72, step:6, image:'/assets/products/deye-50kw-premium.webp', visual:'cutout'},
            {id:'felicity-6k', category:'inverters', brand:'Felicity Solar', model:'IVEM 6 kW', specs:['6 kW','Híbrido','Aplicación residencial'], pack:'Pallet estimado: 16 unidades', fill:0.25, step:16, image:'/assets/brands/felicity-logo-new.png', visual:'brand'},
            {id:'felicity-10k', category:'inverters', brand:'Felicity Solar', model:'IVGM 10 kW', specs:['10 kW','Híbrido','Gestión solar + batería'], pack:'Pallet estimado: 12 unidades', fill:0.33, step:12, image:'/assets/brands/felicity-logo-new.png', visual:'brand'},
            {id:'felicity-50k', category:'inverters', brand:'Felicity Solar', model:'IVGM50KHP3G2', specs:['50 kW','Trifásico HV','IP65'], pack:'Pallet estimado: 6 unidades', fill:0.7, step:6, image:'/assets/brands/felicity-logo-new.png', visual:'brand'},
            {id:'must-6k', category:'inverters', brand:'MUST', model:'PV1800 LV2 6.2 kW', specs:['6,2 kW','Off-grid','MPPT integrado'], pack:'Pallet estimado: 16 unidades', fill:0.25, step:16, image:'/assets/brands/must.svg', visual:'brand'},
            {id:'must-12k', category:'inverters', brand:'MUST', model:'Híbrido 12 kW', specs:['12 kW','Alta potencia','Aplicación residencial/comercial'], pack:'Pallet estimado: 12 unidades', fill:0.36, step:12, image:'/assets/brands/must.svg', visual:'brand'},

            {id:'deye-rwf10', category:'batteries', brand:'Deye', model:'RW-F10.6', specs:['10,64 kWh','LiFePO₄','Montaje en pared'], pack:'Pallet estimado: 8 unidades · litio', fill:0.58, step:8, image:'/assets/brands/deye-mini.webp', visual:'brand', regulated:true},
            {id:'deye-bosg', category:'batteries', brand:'Deye', model:'BOS-G HV Module', specs:['5,12 kWh/módulo','Alta tensión','Sistema modular'], pack:'Pallet estimado: 12 módulos · litio', fill:0.42, step:12, image:'/assets/brands/deye-mini.webp', visual:'brand', regulated:true},
            {id:'felicity-lpba100', category:'batteries', brand:'Felicity Solar', model:'LPBA 48 V 100 Ah', specs:['5,12 kWh','LiFePO₄','48 V'], pack:'Pallet estimado: 12 unidades · litio', fill:0.4, step:12, image:'/assets/brands/felicity-logo-new.png', visual:'brand', regulated:true},
            {id:'felicity-lpba300', category:'batteries', brand:'Felicity Solar', model:'LPBA 48 V 300 Ah', specs:['15 kWh aprox.','LiFePO₄','Alta capacidad'], pack:'Pallet estimado: 4 unidades · litio', fill:0.82, step:4, image:'/assets/brands/felicity-logo-new.png', visual:'brand', regulated:true},
            {id:'must-lp1600', category:'batteries', brand:'MUST', model:'LP1600 51,2 V', specs:['5,12 kWh','LiFePO₄','Rack / pared'], pack:'Pallet estimado: 12 unidades · litio', fill:0.4, step:12, image:'/assets/brands/must.svg', visual:'brand', regulated:true},
            {id:'ecoflow-dpu-batt', category:'batteries', brand:'EcoFlow', model:'DELTA Pro Ultra Battery', specs:['6,144 Wh','Apilable','Sistema DPU'], pack:'Pallet estimado: 8 unidades · litio', fill:0.52, step:8, image:'/assets/brands/ecoflow-logo-mini.webp', visual:'brand', regulated:true},

            {id:'eco-river2pro', category:'stations', brand:'EcoFlow', model:'RIVER 2 Pro', specs:['768 Wh','800 W','Portátil'], pack:'Pallet estimado: 24 unidades · litio', fill:0.22, step:24, image:'/assets/products/ecoflow-dpu-premium.webp', visual:'cutout', regulated:true},
            {id:'eco-delta2max', category:'stations', brand:'EcoFlow', model:'DELTA 2 Max', specs:['2,048 Wh','2,400 W','Expandable'], pack:'Pallet estimado: 12 unidades · litio', fill:0.36, step:12, image:'/assets/products/ecoflow-dpu-premium.webp', visual:'cutout', regulated:true},
            {id:'eco-deltapro', category:'stations', brand:'EcoFlow', model:'DELTA Pro', specs:['3,600 Wh','3,600 W','Expandable'], pack:'Pallet estimado: 8 unidades · litio', fill:0.55, step:8, image:'/assets/products/ecoflow-dpu-premium.webp', visual:'cutout', regulated:true},
            {id:'eco-deltapro3', category:'stations', brand:'EcoFlow', model:'DELTA Pro 3', specs:['4,096 Wh','4,000 W','120/240 V'], pack:'Pallet estimado: 6 unidades · litio', fill:0.62, step:6, image:'/assets/products/ecoflow-dpu-premium.webp', visual:'cutout', regulated:true},
            {id:'eco-dpu', category:'stations', brand:'EcoFlow', model:'DELTA Pro Ultra', specs:['6,144 Wh','7,200 W','Hasta 90 kWh'], pack:'Pallet estimado: 4 unidades · litio', fill:0.9, step:4, image:'/assets/products/ecoflow-dpu-premium.webp', visual:'cutout', regulated:true}
        ];

        // Los datos verificados reemplazan la información resumida del catálogo.
        const OFFICIAL_DATA = {
            'longi-x10-670': {
                model:'Hi-MO X10 LR7-72HVH',
                specs:['Potencia: 630–650 W','Eficiencia: hasta 24,1 %','Voc: 53,5–53,9 V','Isc: 14,97–15,29 A','Dimensiones: 2382×1134×30 mm','Peso: 28,5 kg'],
                pack:'36 módulos/pallet · 720 módulos/40’ HC',
                step:36,
                pdf:'/assets/datasheets-original/longi-x10-670.pdf'
            },
            'longi-x10-560': {
                model:'Hi-MO X10 LR7-60HVHL',
                specs:['Potencia: 535–560 W','Eficiencia: hasta 24,8 %','Voc: 44,78–45,28 V','Isc: 15,15–15,65 A','Dimensiones: 1990×1134×30 mm','Peso: 16,3 kg'],
                pack:'36 módulos/pallet · 792 módulos/40’ HC',
                step:36,
                pdf:'/assets/datasheets-original/longi-x10-560.pdf'
            },
            'longi-himo7-620': {
                model:'Hi-MO 7 LR7-72HGD',
                specs:['Potencia: 585–620 W','Eficiencia: hasta 23,0 %','Voc: 52,01–52,75 V','Isc: 14,29–14,85 A','Dimensiones: 2382×1134×30 mm','Peso: 33,5 kg'],
                pack:'36 módulos/pallet · 720 módulos/40’ HC',
                step:36,
                pdf:'/assets/datasheets-original/longi-himo7-620.pdf'
            },
            'trina-vertex-720': {
                model:'Vertex N TSM-NEG21C.20',
                specs:['Potencia: 715–740 W','Eficiencia: hasta 23,8 %','Vmp: 41,10–42,10 V','Imp: 17,40–17,58 A','Dimensiones: 2384×1303×33 mm','Peso: 38,3 kg'],
                pack:'33 módulos/pallet · 594 módulos/40’ HC',
                step:33,
                pdf:'/assets/datasheets-original/trina-vertex-720.pdf'
            },
            'trina-vertexs-455': {
                model:'Vertex S+ TSM-NEG9R.28',
                specs:['Potencia: 430–455 W','Tecnología: N-type i-TOPCon','Módulo: doble vidrio','Tensión sistema: 1500 V DC','Aplicación: residencial/C&I','Garantía: según ficha oficial'],
                pack:'36 módulos/pallet · confirmar carga 40’ HC',
                step:36,
                pdf:'/assets/datasheets-original/trina-vertexs-455.pdf'
            },
            'deye-6k-lv': {
                model:'SUN-6K-SG01LP1-US/EU',
                specs:['Salida: 6 kW','Batería: 40–60 V DC','Tipo: híbrido monofásico','PV: doble MPPT','Protección: IP65','Aplicación: residencial'],
                pack:'Pallet de fábrica: confirmar en cotización',
                step:16,
                pdf:'/assets/datasheets-original/deye-6k-lv.pdf'
            },
            'deye-50k-hv': {
                model:'SUN-50K-SG01HP3-EU-BM4',
                specs:['Salida: 50 kW','Batería: 160–800 V','Carga/descarga: 100 A','Entrada PV máx.: 65 kW','MPPT: 4','Dimensiones/peso: ver ficha'],
                pack:'Pallet de fábrica: confirmar · unidad aprox. 80 kg',
                step:6,
                pdf:'/assets/datasheets-original/deye-50k-hv.pdf'
            },
            'ecoflow-dpu-batt': {
                model:'DELTA Pro Ultra Battery',
                specs:['Capacidad: 6144 Wh','Tensión: 102,4 V','Capacidad nominal: 60 Ah','Química: LFP','Dimensiones: 660×455×204 mm','Peso: 50,7 kg'],
                pack:'Pallet de fábrica: confirmar · mercancía de litio',
                step:8,
                pdf:'/assets/datasheets-original/eco-dpu.pdf'
            },
            'eco-river2pro': {
                model:'RIVER 2 Pro',
                specs:['Capacidad: 768 Wh','Salida AC: 800 W','Pico: 1600 W','Entrada solar: 220 W','Dimensiones: 270×260×226 mm','Peso: 7,8 kg'],
                pack:'Pallet de fábrica: confirmar · mercancía de litio',
                step:24,
                pdf:'/assets/datasheets-original/eco-river2pro.pdf'
            },
            'eco-delta2max': {
                model:'DELTA 2 Max',
                specs:['Capacidad: 2048 Wh','Salida AC: 2400 W','Pico: 4800 W','Entrada solar: 1000 W','Dimensiones: 497×242×305 mm','Peso: 23 kg'],
                pack:'Pallet de fábrica: confirmar · mercancía de litio',
                step:12,
                pdf:'/assets/datasheets-original/eco-delta2max.pdf'
            },
            'eco-dpu': {
                model:'DELTA Pro Ultra',
                specs:['Capacidad base: 6144 Wh','Salida AC: 7200 W','Solar máx.: 5600 W','Escalable: hasta 90 kWh','Inversor: 690×481×214 mm','Peso inversor: 32,1 kg'],
                pack:'Pallet de fábrica: confirmar · mercancía de litio',
                step:4,
                pdf:'/assets/datasheets-original/eco-dpu.pdf'
            }
        };

        // Especificaciones principales tomadas de los catálogos web de los fabricantes.
        // Estas referencias se mantienen visibles aunque todavía no dispongamos del PDF original.
        const WEB_DATA = {
            'trina-vertex-625': {model:'Vertex N 625 W', specs:['Potencia: hasta 625 W','Tecnología: N-type i-TOPCon','Construcción: bifacial doble vidrio','Tensión sistema: 1500 V DC','Aplicación: grandes instalaciones','Garantía: según serie suministrada']},
            'deye-12k-lv': {model:'SUN-12K-SG02LP1-EU', specs:['Salida nominal: 12 kW','Batería: 40–60 V DC','Tipo: híbrido monofásico','Entrada PV: hasta 18 kW','Seguimiento: 3 MPPT','Protección: IP65']},
            'deye-20k-3p': {model:'SUN-20K-SG05LP3-EU', specs:['Salida nominal: 20 kW','Batería: baja tensión 40–60 V','Tipo: híbrido trifásico','Entrada PV: hasta 30 kW','Seguimiento: 3 MPPT','Protección: IP65']},
            'felicity-6k': {model:'IVEM 6 kW', specs:['Salida nominal: 6 kW','Tipo: inversor híbrido','Batería: sistema de baja tensión','Control solar: MPPT integrado','Onda de salida: senoidal pura','Uso: residencial y respaldo']},
            'felicity-10k': {model:'IVGM 10 kW', specs:['Salida nominal: 10 kW','Tipo: inversor híbrido','Gestión: solar + red + batería','Control solar: MPPT','Uso: residencial/comercial','Configuración eléctrica: confirmar']},
            'felicity-50k': {model:'IVGM50KHP3G2', specs:['Salida nominal: 50 kW','Tipo: híbrido trifásico','Batería: alta tensión','Control solar: múltiples MPPT','Protección: IP65','Uso: comercial/industrial']},
            'must-6k': {model:'PV1800 ECO 6.2 kW', specs:['Salida nominal: 6200 W','Tipo: off-grid alta frecuencia','Batería: 48 V DC','Entrada PV: hasta 500 V','Control solar: MPPT integrado','Salida: onda senoidal pura']},
            'must-12k': {model:'Inversor híbrido 12 kW', specs:['Salida nominal: 12 kW','Tipo: híbrido de alta potencia','Gestión: solar + red + batería','Control solar: MPPT','Uso: residencial/comercial','Voltaje: según configuración']},
            'deye-rwf10': {model:'RW-F10.6', specs:['Energía nominal: 10,64 kWh','Capacidad: 208 Ah','Tensión nominal: 51,2 V','Química: LiFePO₄','Profundidad descarga: hasta 90 %','Montaje: pared o suelo']},
            'deye-bosg': {model:'BOS-G HV Module', specs:['Energía por módulo: 5,12 kWh','Tensión nominal: 51,2 V','Capacidad: 100 Ah','Química: LiFePO₄','Sistema: modular de alta tensión','Instalación: rack BOS-G']},
            'felicity-lpba100': {model:'LPBA 48 V 100 Ah', specs:['Energía nominal: 5,12 kWh','Tensión nominal: 51,2 V','Capacidad: 100 Ah','Química: LiFePO₄','Comunicación: CAN/RS485','Montaje: pared o suelo']},
            'felicity-lpba300': {model:'LPBA 48 V 300 Ah', specs:['Energía nominal: 15,36 kWh','Tensión nominal: 51,2 V','Capacidad: 300 Ah','Química: LiFePO₄','BMS: integrado','Uso: almacenamiento residencial']},
            'must-lp1600': {model:'LP1600 51,2 V', specs:['Energía nominal: 5,12 kWh','Tensión nominal: 51,2 V','Capacidad: 100 Ah','Química: LiFePO₄','Comunicación: CAN/RS485','Montaje: rack o pared']},
            'eco-deltapro': {model:'DELTA Pro', specs:['Capacidad: 3600 Wh','Salida AC: 3600 W','Pico: 7200 W','Entrada solar: hasta 1600 W','Dimensiones: 635×285×416 mm','Peso: aprox. 45 kg']},
            'eco-deltapro3': {model:'DELTA Pro 3', specs:['Capacidad: 4096 Wh','Salida AC: 4000 W','Pico: 8000 W','Entrada solar: hasta 2600 W','Dimensiones: 693×341×410 mm','Peso: 51,5 kg']}
        };

        const CATALOG = PRODUCTS.map(product => ({
            ...product,
            ...(WEB_DATA[product.id] || {}),
            ...(OFFICIAL_DATA[product.id] || {})
        }));

        const CATEGORIES = [
            {id:'all', label:'Todos', icon:'layout-grid'},
            {id:'panels', label:'Paneles', icon:'sun'},
            {id:'inverters', label:'Inversores', icon:'zap'},
            {id:'batteries', label:'Baterías', icon:'battery-charging'},
            {id:'stations', label:'Estaciones de energía', icon:'power'}
        ];

        (function initContainerConfigurator() {
            const grid = document.getElementById('product-grid');
            if (!grid) {
                lucide.createIcons();
                return;
            }

            function loadSavedCart() {
                try {
                    const saved = JSON.parse(localStorage.getItem('wexmor-full-container-v2') || '{}');
                    const entry = CATALOG.find(({id}) => Number.isInteger(saved?.[id]) && saved[id] > 0 && saved[id] <= 99);
                    return entry ? {[entry.id]: saved[entry.id]} : {};
                } catch {
                    return {};
                }
            }

            const state = {
                category: 'all',
                brand: 'all',
                search: '',
                cart: loadSavedCart()
            };
            const $ = (id) => document.getElementById(id);
            const categoryFilters = $('category-filters');
            const brandFilter = $('brand-filter');
            const searchInput = $('catalog-search');
            const cartItems = $('cart-items');
            const emptyCart = $('empty-cart');
            const cartPanel = $('container-cart');
            const selection = document.querySelector('.selection-strip');
            const quoteLink = document.querySelector('.bar .compact');

            // Keep filters for reloads and back navigation, including jumps to the cart.
            const filterKey = 'wexmor-catalog-filters';
            function saveFilters() {
                const {category, brand, search} = state;
                try { sessionStorage.setItem(filterKey, JSON.stringify({category,brand,search,source:requested})); } catch {}
            }
            function restoredFilters() {
                if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') return;
                try {
                    const saved = JSON.parse(sessionStorage.getItem(filterKey));
                    if (saved?.source === requested) return saved;
                } catch {}
            }
            $('catalog-count').textContent = CATALOG.length;

            CATEGORIES.forEach(category => {
                const button = document.createElement('button');
                button.type = 'button';
                button.dataset.category = category.id;
                button.className = 'category-btn shrink-0 inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition';
                button.innerHTML = `<i data-lucide="${category.icon}" class="w-4 h-4"></i>${category.label}`;
                button.addEventListener('click', () => {
                    state.category = category.id;
                    saveFilters();
                    renderAll();
                });
                categoryFilters.appendChild(button);
            });

            [...new Set(CATALOG.map(product => product.brand))].sort().forEach(brand => {
                const option = document.createElement('option');
                option.value = brand;
                option.textContent = brand;
                brandFilter.appendChild(option);
            });

            const categories = {
                panels: 'paneles solares', inverters: 'inversores',
                batteries: 'baterías', stations: 'estaciones de energía'
            };
            function normalizeSearch(text) {
                return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
                    .replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s+(k?wh?|v|ah)\b/g,'$1$2')
                    .replace(/[-–/]+/g,' ')
                    .replace(/\b(\d+(?:\.\d+)?)k(wh?)\b/g, (_,n,unit)=>Math.round(Number(n)*1e6)/1000+unit)
                    .trim();
            }
            const searchIndex = CATALOG.map(product => {
                const text = normalizeSearch([product.brand, product.model, ...product.specs, categories[product.category]].join(' '));
                return {compact:text.replace(/\s/g,''), words:text.split(/\s+/)};
            });
            function filteredProducts() {
                const terms = normalizeSearch(state.search).split(/\s+/);
                return CATALOG.filter((product, index) => {
                    const matchesCategory = state.category === 'all' || product.category === state.category;
                    const matchesBrand = state.brand === 'all' || product.brand === state.brand;
                    const {compact, words} = searchIndex[index];
                    // Match a complete measurement so 2 kW never selects 12 kW or 2 kWh.
                    return matchesCategory && matchesBrand && terms.every(term =>
                        /^\d+(?:\.\d+)?(?:k?wh?|v|ah)$/.test(term) ? words.includes(term) : compact.includes(term));
                });
            }

            function productVisual(product) {
                const logo = product.visual === 'brand';
                const label = logo ? product.brand : 'Imagen de referencia · ' + product.brand;
                const photo = `<img src="${product.image}" alt="${label}" width="480" height="480" loading="lazy">`;
                const content = product.page ? `<a href="${product.page}" aria-label="Ver ${product.model}">${photo}</a>` : photo;
                return `<div class="product-visual ${product.visual}">${content}${logo ? '' : '<small>Imagen de referencia</small>'}</div>`;
            }

            function renderProducts() {
                const products = filteredProducts();
                $('results-label').textContent = `${products.length} ${products.length === 1 ? 'producto' : 'productos'}`;
                grid.innerHTML = products.map(product => {
                    const quantity = state.cart[product.id] || 0;
                    return `
                        <article class="catalog-card rounded-3xl border ${quantity ? 'border-amber-500/45' : 'border-neutral-800'} p-5 space-y-4 transition hover:-translate-y-0.5 hover:border-neutral-600">
                            ${productVisual(product)}
                            <div class="flex items-start justify-between gap-3">
                                <div>
                                    <span class="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-500">${product.brand}</span>
                                    <h3 class="text-lg font-black mt-1">${product.page ? `<a class="underline" href="${product.page}">${product.model} ↗</a>` : product.model}</h3>
                                </div>
                                ${product.regulated ? '<span title="Transporte regulado" class="rounded-full border border-amber-500/25 bg-amber-500/10 px-2 py-1 text-[9px] font-bold text-amber-400">LITIO</span>' : ''}
                            </div>
                            <div class="grid grid-cols-2 gap-2">${product.specs.map(spec => `<div class="spec-chip rounded-xl px-3 py-2 text-[11px] leading-snug text-neutral-200">${spec}</div>`).join('')}</div>
                            <p class="text-[11px] text-neutral-500">${product.pack}</p>
                            <div class="flex items-center justify-between gap-3 pt-2 border-t border-neutral-800">
                                <div class="grid gap-2 text-sm text-neutral-300">
                                    <a href="${product.page ? product.pdf : '/assets/specs/'+product.id+'.pdf'}" target="_blank" rel="noopener noreferrer" class="underline">Ficha PDF ligera ↗</a>
                                    ${product.pdf&&!product.page ? `<a href="${product.pdf}" target="_blank" rel="noopener noreferrer">PDF original ↗</a>` : ''}
                                    ${quantity ? '<a class="text-amber-400" href="#container-cart">Revisar cantidad ↓</a>' : ''}
                                </div>
                                <div class="flex items-center rounded-xl border border-neutral-700 bg-black overflow-hidden">
                                    <button type="button" data-action="minus" data-id="${product.id}" class="w-10 h-10 text-lg text-neutral-400 hover:bg-neutral-800 hover:text-white" aria-label="Quitar un contenedor de ${product.model}">−</button>
                                    <span class="min-w-16 text-center"><strong class="block text-sm leading-none">${quantity}</strong><small class="text-xs text-neutral-500">contenedor${quantity === 1 ? '' : 'es'}</small></span>
                                    <button type="button" data-action="plus" data-id="${product.id}" class="w-10 h-10 text-lg text-black bg-amber-500 hover:bg-amber-400" aria-label="Cotizar un contenedor de ${product.model}">+</button>
                                </div>
                            </div>
                        </article>`;
                }).join('') || '<div class="md:col-span-2 rounded-3xl border border-neutral-800 bg-[#111112] p-12 text-center"><p class="font-bold">No encontramos productos</p><p class="text-sm text-neutral-500 mt-2">Prueba otra marca, categoría o búsqueda.</p></div>';

                grid.querySelectorAll('[data-action]').forEach(button => {
                    button.addEventListener('click', () => {
                        
                        changeQuantity(button.dataset.id, button.dataset.action === 'plus' ? 1 : -1);
                    });
                });
            }

            function cartEntries() {
                return CATALOG
                    .filter(product => (state.cart[product.id] || 0) > 0)
                    .map(product => ({product, quantity: state.cart[product.id]}));
            }

            function saveCart() {
                try { localStorage.setItem('wexmor-full-container-v2', JSON.stringify(state.cart)); } catch {}
            }

            function changeQuantity(id, delta, exactValue) {
                const product = CATALOG.find(item => item.id === id);
                if (!product) return;
                const selected = cartEntries()[0];
                if (selected && selected.product.id !== id) {
                    const replace = window.confirm(`La solicitud solo puede contener una referencia.\n\n¿Reemplazar ${selected.product.brand} ${selected.product.model} por ${product.brand} ${product.model}?`);
                    if (!replace) return;
                    state.cart = {};
                }
                const current = state.cart[id] || 0;
                const next = exactValue !== undefined ? exactValue : Math.max(0, current + delta);
                if (next > 99) {renderCart();return;}
                if (next === 0) delete state.cart[id];
                else state.cart[id] = next;
                saveCart();
                const focused=document.activeElement;
                const attr=['data-cart-plus','data-cart-minus','data-action'].find(k=>focused.hasAttribute(k));
                renderProducts();
                renderCart();
                lucide.createIcons();
                if (attr) {
                    const selector=attr==='data-action' ? '[data-id="'+id+'"][data-action="'+focused.dataset.action+'"]' : '['+attr+'="'+id+'"]';
                    document.querySelector(selector)?.focus({preventScroll:true});
                }
                cartPanel.classList.remove('cart-pulse');
                void cartPanel.offsetWidth;
                cartPanel.classList.add('cart-pulse');
            }

            function renderCart() {
                const entries = cartEntries();
                const item = entries[0];
                quoteLink.href = item ? '#container-cart' : '#cotizador';
                selection.hidden = !item;
                selection.querySelector('span').textContent = item
                    ? `${item.quantity} ${item.quantity===1?'contenedor':'contenedores'} · ${item.product.brand} ${item.product.model}` : '';
                emptyCart.classList.toggle('hidden', entries.length > 0);
                cartItems.classList.toggle('hidden', entries.length === 0);
                $('send-proposal').disabled = entries.length === 0;
                $('copy-proposal').disabled = entries.length === 0;

                cartItems.innerHTML = entries.map(({product, quantity}) => `
                    <div class="cart-line p-4 flex items-center gap-3">
                        <div class="min-w-0 flex-1">
                            <span class="text-[9px] font-bold uppercase tracking-wider text-amber-500">${product.brand}</span>
                            <p class="text-sm font-bold">${product.model}</p>
                            <p class="text-[10px] text-neutral-500">${quantity} ${quantity === 1 ? 'contenedor completo' : 'contenedores completos'} · 40’ HC</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <button type="button" aria-label="Quitar contenedor" data-cart-minus="${product.id}" class="w-8 h-8 rounded-lg border border-neutral-700 text-neutral-400 hover:text-white">−</button>
                            <input data-cart-input="${product.id}" type="number" min="1" step="1" max="99" required value="${quantity}" aria-label="Cantidad de contenedores" class="w-16 rounded-lg border border-neutral-700 bg-black px-2 py-2 text-center text-sm font-bold outline-none focus:border-amber-500">
                            <button type="button" aria-label="Añadir contenedor" data-cart-plus="${product.id}" class="w-8 h-8 rounded-lg bg-amber-500 text-black hover:bg-amber-400">+</button>
                        </div>
                    </div>`).join('');

                cartItems.querySelectorAll('[data-cart-minus]').forEach(button => button.addEventListener('click', () => {
                    
                    changeQuantity(button.dataset.cartMinus, -1);
                }));
                cartItems.querySelectorAll('[data-cart-plus]').forEach(button => button.addEventListener('click', () => {
                    
                    changeQuantity(button.dataset.cartPlus, 1);
                }));
                cartItems.querySelectorAll('[data-cart-input]').forEach(input => input.addEventListener('change', () => {
                    if (input.reportValidity()) changeQuantity(input.dataset.cartInput, 0, input.valueAsNumber);
                }));
            }

            function renderFilters() {
                document.querySelectorAll('.category-btn').forEach(button => {
                    const active = button.dataset.category === state.category;
                    button.setAttribute('aria-pressed',String(active));
                    button.className = `category-btn shrink-0 inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition ${active ? 'border-amber-500 bg-amber-500 text-black' : 'border-neutral-800 bg-black text-neutral-400 hover:border-neutral-600 hover:text-white'}`;
                });
            }

            function renderAll() {
                renderFilters();
                renderProducts();
                renderCart();
                lucide.createIcons();
            }

            function requestCode() {
                let existing; try { existing=sessionStorage.getItem('wexmor-request-code'); } catch {}
                if (existing) return existing;
                const now = new Date();
                const day = String(now.getDate()).padStart(2, '0');
                const month = String(now.getMonth() + 1).padStart(2, '0');
                const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
                const code = `WEX-${now.getFullYear().toString().slice(-2)}${month}${day}-${suffix}`;
                try { sessionStorage.setItem('wexmor-request-code', code); } catch {}
                return code;
            }

            function proposalText() {
                const entries = cartEntries();
                const name = $('request-name').value.trim() || 'No indicado';
                const destination = $('request-destination').value.trim() || 'No indicado';
                const notes = $('request-notes').value.trim() || 'Sin observaciones';
                const regulated = entries.some(entry => entry.product.regulated);
                const lines = entries.map(({product, quantity}) => `• ${product.brand} ${product.model}: ${quantity} ${quantity === 1 ? 'contenedor completo' : 'contenedores completos'} de 40’ HC`);
                return [
                    `SOLICITUD DE COTIZACIÓN ${requestCode()}`,
                    '',
                    `Cliente/empresa: ${name}`,
                    `Destino: ${destination}`,
                    'Formato: contenedores completos de una sola referencia y fábrica',
                    '',
                    ...($('request-payment').value ? ['Preferencia de pago: '+$('request-payment').value, ''] : []),
                    'PRODUCTO SELECCIONADO',
                    ...lines,
                    '',
                    `Mercancía con litio: ${regulated ? 'Sí — requiere validación' : 'No identificada'}`,
                    `Observaciones: ${notes}`,
                    '',
                    'Solicito confirmar unidades por contenedor, paletización, disponibilidad, origen, plazo, precio y condiciones de pago por transferencia bancaria internacional o USDT.'
                ].join('\n');
            }

            searchInput.addEventListener('input', () => {
                state.search = searchInput.value;
                saveFilters();
                renderProducts();
                lucide.createIcons();
            });
            brandFilter.addEventListener('change', () => {
                state.brand = brandFilter.value;
                saveFilters();
                renderProducts();
                lucide.createIcons();
            });
            $('clear-filters').addEventListener('click', () => {
                state.category = 'all';
                state.brand = 'all';
                state.search = '';
                searchInput.value = '';
                brandFilter.value = 'all';
                saveFilters();
                renderAll();
            });
            $('reset-container').addEventListener('click', () => {
                if (!cartEntries().length || window.confirm('¿Eliminar el producto seleccionado de la solicitud?')) {
                    state.cart = {};
                    saveCart();
                    renderAll();
                }
            });
            $('send-proposal').addEventListener('click', () => {
                if (!cartEntries().length || !cartItems.querySelector('[data-cart-input]').reportValidity()) return;
                window.track?.("whatsapp", cartEntries()[0].product.model);
                window.open(`https://wa.me/15613122929?text=${encodeURIComponent(proposalText())}`, '_blank', 'noopener,noreferrer');
            });
            $('copy-proposal').addEventListener('click', async () => {
                if (!cartEntries().length || !cartItems.querySelector('[data-cart-input]').reportValidity()) return;
                const text = proposalText();
                try {
                    await navigator.clipboard.writeText(text);
                } catch {
                    const helper = document.createElement('textarea');
                    helper.value = text;
                    helper.style.position = 'fixed';
                    helper.style.opacity = '0';
                    document.body.appendChild(helper);
                    helper.select();
                    document.execCommand('copy');
                    helper.remove();
                }
                const button = $('copy-proposal');
                const original = button.innerHTML;
                button.innerHTML = '<i data-lucide="check" class="w-4 h-4"></i> Resumen copiado';
                lucide.createIcons();
                setTimeout(() => {
                    button.innerHTML = original;
                    lucide.createIcons();
                }, 1800);
            });

            const requested = new URLSearchParams(location.search).get('marca');
            const saved=restoredFilters();
            const brand=saved?.brand || requested;
            if ([...brandFilter.options].some(o=>o.value===brand)) brandFilter.value=state.brand=brand;
            if (CATEGORIES.some(c=>c.id===saved?.category)) state.category=saved.category;
            if (typeof saved?.search==='string') searchInput.value=state.search=saved.search;
            saveFilters();
            renderAll();
        })();
