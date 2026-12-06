/* ============================================================
   TAVESHA PRODUCT DATA — 80+ Indian Couture Pieces
   Images: Unsplash (Free for commercial use — see credits.html)
   ============================================================ */

const PRODUCTS = [
  // ========== SAREES (20) ==========
  { id:1,  name:"Banarasi Katan Silk Saree", type:"saree", price:"₹28,500", desc:"Pure Katan silk with intricate gold zari brocade from Varanasi.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Pure Katan Silk", craft:"Banarasi Zari Brocade", origin:"Varanasi, UP", credit:"Unsplash" },
  { id:2,  name:"Kanjivaram Temple Border Saree", type:"saree", price:"₹34,000", desc:"Temple-border Kanjivaram in emerald with gold zari.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Pure Silk", craft:"Kanjivaram Weave", origin:"Kanchipuram, TN", credit:"Unsplash" },
  { id:3,  name:"Kalamkari Cotton Saree", type:"saree", price:"₹6,500", desc:"Hand-painted Kalamkari with natural dyes from Andhra.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Kalamkari Hand Painting", origin:"Srikalahasti, AP", credit:"Unsplash" },
  { id:4,  name:"Paithani Silk Saree", type:"saree", price:"₹45,000", desc:"Maharashtrian Paithani with peacock motif pallu.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Pure Silk", craft:"Paithani Weave", origin:"Paithan, MH", credit:"Unsplash" },
  { id:5,  name:"Chanderi Silk Saree", type:"saree", price:"₹12,000", desc:"Lightweight Chanderi with gold zari border.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Chanderi Silk", craft:"Zari Border Weave", origin:"Madhya Pradesh", credit:"Unsplash" },
  { id:6,  name:"Bandhani Gharchola Saree", type:"saree", price:"₹22,000", desc:"Gujarati Gharchola with hand-tied Bandhani dots.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Gajji Silk", craft:"Bandhani Tie-Dye", origin:"Bhuj, Gujarat", credit:"Unsplash" },
  { id:7,  name:"Patola Double Ikat Saree", type:"saree", price:"₹68,000", desc:"Patan Patola double ikat, heirloom quality.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Pure Silk", craft:"Patola Double Ikat", origin:"Patan, Gujarat", credit:"Unsplash" },
  { id:8,  name:"Jamdani Cotton Saree", type:"saree", price:"₹15,500", desc:"Bengal Jamdani with intricate woven motifs.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Jamdani Weave", origin:"West Bengal", credit:"Unsplash" },
  { id:9,  name:"Mysore Silk Saree", type:"saree", price:"₹18,000", desc:"Pure Mysore silk with traditional gold border.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Mysore Silk", craft:"Mysore Weave", origin:"Karnataka", credit:"Unsplash" },
  { id:10, name:"Pochampally Ikat Saree", type:"saree", price:"₹9,800", desc:"Telangana Pochampally ikat in geometric patterns.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Silk Cotton", craft:"Ikat Weave", origin:"Telangana", credit:"Unsplash" },
  { id:11, name:"Tussar Silk Saree", type:"saree", price:"₹11,200", desc:"Bhagalpur Tussar silk with hand-painted Madhubani.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Tussar Silk", craft:"Madhubani Painting", origin:"Bihar", credit:"Unsplash" },
  { id:12, name:"Linen Handloom Saree", type:"saree", price:"₹4,800", desc:"Pure linen handloom with minimal zari border.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Linen", craft:"Handloom Weave", origin:"West Bengal", credit:"Unsplash" },
  { id:13, name:"Organza Floral Saree", type:"saree", price:"₹8,500", desc:"Modern organza with hand-painted florals.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Organza", craft:"Hand Painting", origin:"Delhi", credit:"Unsplash" },
  { id:14, name:"Georgette Sequin Saree", type:"saree", price:"₹14,000", desc:"Contemporary georgette with all-over sequin work.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Sequin Embroidery", origin:"Mumbai", credit:"Unsplash" },
  { id:15, name:"Cotton Silk Saree", type:"saree", price:"₹5,600", desc:"Everyday cotton-silk blend with contrast border.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Cotton Silk", craft:"Handloom", origin:"Tamil Nadu", credit:"Unsplash" },
  { id:16, name:"Banarasi Georgette Saree", type:"saree", price:"₹19,500", desc:"Lightweight Banarasi georgette with zari buti.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Banarasi Zari", origin:"Varanasi, UP", credit:"Unsplash" },
  { id:17, name:"Uppada Silk Saree", type:"saree", price:"₹16,800", desc:"Andhra Uppada silk with jamdani-style motifs.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Pure Silk", craft:"Uppada Weave", origin:"Andhra Pradesh", credit:"Unsplash" },
  { id:18, name:"Sambalpuri Ikat Saree", type:"saree", price:"₹13,500", desc:"Odisha Sambalpuri bandha with traditional motifs.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Cotton Silk", craft:"Sambalpuri Ikat", origin:"Odisha", credit:"Unsplash" },
  { id:19, name:"Kota Doria Saree", type:"saree", price:"₹3,800", desc:"Rajasthani Kota Doria in pastel checks.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Cotton Silk", craft:"Kota Doria Weave", origin:"Rajasthan", credit:"Unsplash" },
  { id:20, name:"Velvet Bridal Saree", type:"saree", price:"₹38,000", desc:"Deep velvet bridal saree with zardozi border.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Velvet", craft:"Zardozi Embroidery", origin:"Delhi", credit:"Unsplash" },

  // ========== LEHENGAS (20) ==========
  { id:21, name:"Bridal Zardozi Lehenga", type:"lehenga", price:"₹78,000", desc:"Heavy zardozi & sequin bridal lehenga in royal maroon.", img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=700&auto=format&fit=crop", fabric:"Velvet & Silk", craft:"Zardozi & Sequin", origin:"Jaipur, Rajasthan", credit:"Unsplash" },
  { id:22, name:"Gota Patti Lehenga", type:"lehenga", price:"₹52,000", desc:"Rajasthani gota patti work lehenga in festive pink.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Silk & Organza", craft:"Gota Patti Appliqué", origin:"Jaipur, Rajasthan", credit:"Unsplash" },
  { id:23, name:"Chikankari Lehenga", type:"lehenga", price:"₹32,000", desc:"Pastel Lucknowi chikankari lehenga with mirror work.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Chikankari", origin:"Lucknow, UP", credit:"Unsplash" },
  { id:24, name:"Bandhani Lehenga Set", type:"lehenga", price:"₹28,500", desc:"Gujarati Bandhani lehenga with mirror-work dupatta.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Gajji Silk", craft:"Bandhani Tie-Dye", origin:"Bhuj, Gujarat", credit:"Unsplash" },
  { id:25, name:"Velvet Embroidered Lehenga", type:"lehenga", price:"₹65,000", desc:"Deep emerald velvet with gold dabka embroidery.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Velvet", craft:"Dabka Embroidery", origin:"Delhi", credit:"Unsplash" },
  { id:26, name:"Organza Pastel Lehenga", type:"lehenga", price:"₹42,000", desc:"Contemporary organza lehenga with 3D florals.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Organza", craft:"3D Floral Appliqué", origin:"Mumbai", credit:"Unsplash" },
  { id:27, name:"Banarasi Lehenga Choli", type:"lehenga", price:"₹55,000", desc:"Pure Banarasi silk lehenga with zari brocade.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Banarasi Silk", craft:"Zari Brocade", origin:"Varanasi, UP", credit:"Unsplash" },
  { id:28, name:"Mirror Work Lehenga", type:"lehenga", price:"₹38,000", desc:"Rajasthani mirror-work lehenga in bright hues.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Cotton Silk", craft:"Mirror Embroidery", origin:"Rajasthan", credit:"Unsplash" },
  { id:29, name:"Kundan Work Lehenga", type:"lehenga", price:"₹72,000", desc:"Bridal kundan and pearl embellished lehenga.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Raw Silk", craft:"Kundan & Pearl", origin:"Delhi", credit:"Unsplash" },
  { id:30, name:"Floral Printed Lehenga", type:"lehenga", price:"₹18,500", desc:"Modern floral printed lehenga for mehendi.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Digital Print", origin:"Mumbai", credit:"Unsplash" },
  { id:31, name:"Zari Tissue Lehenga", type:"lehenga", price:"₹48,000", desc:"Shimmering zari tissue lehenga with scallop dupatta.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Tissue Silk", craft:"Zari Weave", origin:"Varanasi, UP", credit:"Unsplash" },
  { id:32, name:"Gharara Set", type:"lehenga", price:"₹35,000", desc:"Traditional Lucknowi gharara with chikankari.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Chikankari", origin:"Lucknow, UP", credit:"Unsplash" },
  { id:33, name:"Sharara Set", type:"lehenga", price:"₹22,000", desc:"Flowy sharara set with sequin embellishment.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Sequin Work", origin:"Delhi", credit:"Unsplash" },
  { id:34, name:"Peacock Motif Lehenga", type:"lehenga", price:"₹58,000", desc:"Peacock-inspired lehenga with thread & zari.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Thread & Zari", origin:"Jaipur, Rajasthan", credit:"Unsplash" },
  { id:35, name:"Scallop Border Lehenga", type:"lehenga", price:"₹44,000", desc:"Elegant lehenga with scallop border and sequins.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Organza", craft:"Scallop & Sequin", origin:"Mumbai", credit:"Unsplash" },
  { id:36, name:"Ruffle Lehenga", type:"lehenga", price:"₹26,000", desc:"Modern ruffle lehenga for sangeet & cocktails.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Net", craft:"Ruffle Detailing", origin:"Delhi", credit:"Unsplash" },
  { id:37, name:"Kalamkari Lehenga", type:"lehenga", price:"₹39,000", desc:"Hand-painted Kalamkari lehenga with natural dyes.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Cotton Silk", craft:"Kalamkari Painting", origin:"Andhra Pradesh", credit:"Unsplash" },
  { id:38, name:"Chanderi Lehenga", type:"lehenga", price:"₹29,000", desc:"Lightweight Chanderi lehenga with zari border.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Chanderi Silk", craft:"Zari Border", origin:"Madhya Pradesh", credit:"Unsplash" },
  { id:39, name:"Sequin Cape Lehenga", type:"lehenga", price:"₹56,000", desc:"Contemporary lehenga with sequin cape.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Net & Sequin", craft:"Cape Detailing", origin:"Mumbai", credit:"Unsplash" },
  { id:40, name:"Anarkali Lehenga", type:"lehenga", price:"₹33,000", desc:"Anarkali-style lehenga with chikankari.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Chikankari", origin:"Lucknow, UP", credit:"Unsplash" },

  // ========== KURTA SETS (15) ==========
  { id:41, name:"Chikankari Georgette Kurta", type:"kurta", price:"₹8,900", desc:"Lucknowi hand-embroidered chikankari on flowy georgette.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Chikankari Hand Embroidery", origin:"Lucknow, UP", credit:"Unsplash" },
  { id:42, name:"Phulkari Embroidered Suit", type:"kurta", price:"₹9,800", desc:"Punjabi phulkari floss-silk embroidery on chanderi.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Chanderi", craft:"Phulkari Embroidery", origin:"Punjab", credit:"Unsplash" },
  { id:43, name:"Anarkali Chikankari Set", type:"kurta", price:"₹12,500", desc:"Floor-length anarkali with delicate chikankari detailing.", img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Chikankari", origin:"Lucknow, UP", credit:"Unsplash" },
  { id:44, name:"Handloom Cotton Kurta", type:"kurta", price:"₹3,500", desc:"Everyday handloom cotton kurta with minimal detail.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Handloom", origin:"West Bengal", credit:"Unsplash" },
  { id:45, name:"Silk Straight Kurta", type:"kurta", price:"₹7,800", desc:"Minimal silk straight kurta with zari neckline.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Raw Silk", craft:"Zari Detail", origin:"Delhi", credit:"Unsplash" },
  { id:46, name:"Chanderi Kurta Set", type:"kurta", price:"₹6,500", desc:"Chanderi kurta with contrast palazzo.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Chanderi Silk", craft:"Handloom", origin:"Madhya Pradesh", credit:"Unsplash" },
  { id:47, name:"Bandhani Kurta Set", type:"kurta", price:"₹8,200", desc:"Gujarati Bandhani kurta with mirror-work.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Gajji Silk", craft:"Bandhani", origin:"Bhuj, Gujarat", credit:"Unsplash" },
  { id:48, name:"Kalamkari Kurta Set", type:"kurta", price:"₹5,800", desc:"Hand-painted Kalamkari kurta set.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Kalamkari", origin:"Andhra Pradesh", credit:"Unsplash" },
  { id:49, name:"Embroidered Palazzo Set", type:"kurta", price:"₹9,500", desc:"Silk palazzo set with subtle zari embroidery.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Zari Embroidery", origin:"Jaipur", credit:"Unsplash" },
  { id:50, name:"Kota Doria Kurta", type:"kurta", price:"₹4,200", desc:"Rajasthani Kota Doria kurta in pastel checks.", img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=700&auto=format&fit=crop", fabric:"Kota Doria", craft:"Handloom", origin:"Rajasthan", credit:"Unsplash" },
  { id:51, name:"Angrakha Kurta", type:"kurta", price:"₹7,200", desc:"Traditional angrakha kurta with mirror work.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Mirror Work", origin:"Rajasthan", credit:"Unsplash" },
  { id:52, name:"Jacket Kurta Set", type:"kurta", price:"₹14,000", desc:"Kurta with hand-embroidered jacket.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Jacket Embroidery", origin:"Delhi", credit:"Unsplash" },
  { id:53, name:"Lace Kurta Set", type:"kurta", price:"₹11,000", desc:"Contemporary lace-trimmed kurta set.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Lace Detailing", origin:"Mumbai", credit:"Unsplash" },
  { id:54, name:"Printed Cotton Kurta", type:"kurta", price:"₹2,800", desc:"Everyday printed cotton kurta.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Block Print", origin:"Jaipur", credit:"Unsplash" },
  { id:55, name:"Tussar Kurta Set", type:"kurta", price:"₹10,500", desc:"Tussar silk kurta with Madhubani print.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Tussar Silk", craft:"Madhubani Print", origin:"Bihar", credit:"Unsplash" },

  // ========== DUPATTAS (10) ==========
  { id:56, name:"Bandhani Silk Dupatta", type:"dupatta", price:"₹4,200", desc:"Hand-tied Bandhani dupatta from Gujarat on pure silk.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Gajji Silk", craft:"Bandhani Tie-Dye", origin:"Bhuj, Gujarat", credit:"Unsplash" },
  { id:57, name:"Chanderi Silk Dupatta", type:"dupatta", price:"₹3,500", desc:"Lightweight Chanderi dupatta with gold zari border.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Chanderi Silk", craft:"Zari Border Weave", origin:"Madhya Pradesh", credit:"Unsplash" },
  { id:58, name:"Phulkari Dupatta", type:"dupatta", price:"₹2,800", desc:"Punjabi phulkari dupatta in vibrant colors.", img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Phulkari Embroidery", origin:"Punjab", credit:"Unsplash" },
  { id:59, name:"Gota Patti Dupatta", type:"dupatta", price:"₹3,200", desc:"Rajasthani gota patti dupatta with mirror work.", img:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=700&auto=format&fit=crop", fabric:"Georgette", craft:"Gota Patti", origin:"Jaipur", credit:"Unsplash" },
  { id:60, name:"Organza Sequin Dupatta", type:"dupatta", price:"₹2,500", desc:"Modern organza dupatta with all-over sequins.", img:"https://images.unsplash.com/photo-1610189000921-1c1e5f2b3e8f?q=80&w=700&auto=format&fit=crop", fabric:"Organza", craft:"Sequin Work", origin:"Mumbai", credit:"Unsplash" },
  { id:61, name:"Banarasi Zari Dupatta", type:"dupatta", price:"₹5,500", desc:"Pure Banarasi zari dupatta with brocade.", img:"https://images.unsplash.com/photo-1610178411096-2b5f6d45f4d8?q=80&w=700&auto=format&fit=crop", fabric:"Banarasi Silk", craft:"Zari Brocade", origin:"Varanasi", credit:"Unsplash" },
  { id:62, name:"Kota Doria Dupatta", type:"dupatta", price:"₹1,800", desc:"Rajasthani Kota Doria dupatta in pastel checks.", img:"https://images.unsplash.com/photo-1605763240000-7e93b172d754?q=80&w=700&auto=format&fit=crop", fabric:"Kota Doria", craft:"Handloom", origin:"Rajasthan", credit:"Unsplash" },
  { id:63, name:"Kalamkari Dupatta", type:"dupatta", price:"₹2,200", desc:"Hand-painted Kalamkari dupatta.", img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=700&auto=format&fit=crop", fabric:"Cotton", craft:"Kalamkari", origin:"Andhra Pradesh", credit:"Unsplash" },
  { id:64, name:"Velvet Embroidered Dupatta", type:"dupatta", price:"₹6,800", desc:"Velvet dupatta with zardozi embroidery.", img:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=700&auto=format&fit=crop", fabric:"Velvet", craft:"Zardozi", origin:"Delhi", credit:"Unsplash" },
  { id:65, name:"Lace Border Dupatta", type:"dupatta", price:"₹2,000", desc:"Contemporary lace-border dupatta.", img:"https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=700&auto=format&fit=crop", fabric:"Net", craft:"Lace Border", origin:"Mumbai", credit:"Unsplash" },

  // ========== SHERWANI (15) ==========
  { id:66, name:"Ivory Silk Sherwani Set", type:"sherwani", price:"₹42,000", desc:"Regal ivory silk sherwani with tonal thread embroidery.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Raw Silk", craft:"Tonal Thread Embroidery", origin:"Delhi", credit:"Unsplash" },
  { id:67, name:"Bandhgala Velvet Sherwani", type:"sherwani", price:"₹36,500", desc:"Deep emerald velvet bandhgala with gold buttons.", img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=700&auto=format&fit=crop", fabric:"Velvet", craft:"Bandhgala Tailoring", origin:"Jaipur", credit:"Unsplash" },
  { id:68, name:"Embroidered Sherwani", type:"sherwani", price:"₹55,000", desc:"Bridal sherwani with heavy zardozi.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Zardozi", origin:"Delhi", credit:"Unsplash" },
  { id:69, name:"Jodhpuri Suit", type:"sherwani", price:"₹28,000", desc:"Classic Jodhpuri bandhgala suit.", img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=700&auto=format&fit=crop", fabric:"Wool Silk", craft:"Bandhgala", origin:"Jodhpur", credit:"Unsplash" },
  { id:70, name:"Achkan Sherwani", type:"sherwani", price:"₹32,000", desc:"Traditional achkan with thread embroidery.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Thread Work", origin:"Lucknow", credit:"Unsplash" },
  { id:71, name:"Velvet Shawl Sherwani", type:"sherwani", price:"₹48,000", desc:"Sherwani with embroidered velvet shawl.", img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=700&auto=format&fit=crop", fabric:"Velvet", craft:"Shawl Embroidery", origin:"Delhi", credit:"Unsplash" },
  { id:72, name:"Indo-Western Sherwani", type:"sherwani", price:"₹38,000", desc:"Contemporary Indo-Western sherwani.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Silk Blend", craft:"Modern Tailoring", origin:"Mumbai", credit:"Unsplash" },
  { id:73, name:"Kurta Sherwani Set", type:"sherwani", price:"₹25,000", desc:"Sherwani with matching kurta & churidar.", img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Set Tailoring", origin:"Jaipur", credit:"Unsplash" },
  { id:74, name:"Printed Sherwani", type:"sherwani", price:"₹22,000", desc:"Modern printed sherwani for mehendi.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Cotton Silk", craft:"Digital Print", origin:"Delhi", credit:"Unsplash" },
  { id:75, name:"Embroidered Bandhgala", type:"sherwani", price:"₹45,000", desc:"Bandhgala with all-over thread embroidery.", img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Thread Embroidery", origin:"Jaipur", credit:"Unsplash" },
  { id:76, name:"Silk Achkan", type:"sherwani", price:"₹30,000", desc:"Classic silk achkan with zari buttons.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Zari Detail", origin:"Delhi", credit:"Unsplash" },
  { id:77, name:"Groom Sherwani", type:"sherwani", price:"₹65,000", desc:"Bridal groom sherwani with heavy work.", img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=700&auto=format&fit=crop", fabric:"Velvet", craft:"Zardozi", origin:"Jaipur", credit:"Unsplash" },
  { id:78, name:"Nehru Jacket Set", type:"sherwani", price:"₹18,000", desc:"Nehru jacket with silk kurta.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Silk", craft:"Jacket Tailoring", origin:"Delhi", credit:"Unsplash" },
  { id:79, name:"Linen Sherwani", type:"sherwani", price:"₹20,000", desc:"Summer linen sherwani for daytime events.", img:"https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=700&auto=format&fit=crop", fabric:"Linen", craft:"Modern Tailoring", origin:"Mumbai", credit:"Unsplash" },
  { id:80, name:"Zardozi Sherwani", type:"sherwani", price:"₹58,000", desc:"Heavy zardozi bridal sherwani.", img:"https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?q=80&w=700&auto=format&fit=crop", fabric:"Raw Silk", craft:"Zardozi", origin:"Delhi", credit:"Unsplash" }
];

/* ============================================================
   CATALOG STATE + RENDER
   ============================================================ */
let state = { filter: "all", query: "", sort: "default" };

function renderGrid() {
  const grid = document.getElementById("productGrid");
  const countEl = document.getElementById("resultCount");
  if (!grid) return;

  let filtered = PRODUCTS.filter((p) => {
    const matchesFilter = state.filter === "all" || p.type === state.filter;
    const q = state.query.toLowerCase().trim();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.craft.toLowerCase().includes(q) ||
      p.origin.toLowerCase().includes(q) ||
      p.type.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  // Sorting
  if (state.sort === "price-low") {
    filtered.sort((a, b) => parseInt(a.price.replace(/[₹,]/g, "")) - parseInt(b.price.replace(/[₹,]/g, "")));
  } else if (state.sort === "price-high") {
    filtered.sort((a, b) => parseInt(b.price.replace(/[₹,]/g, "")) - parseInt(a.price.replace(/[₹,]/g, "")));
  } else if (state.sort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (countEl) countEl.textContent = `${filtered.length} piece${filtered.length !== 1 ? "s" : ""} found`;

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-state"><b>No pieces found</b><p>Try a different search or filter.</p></div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="card" onclick="location.href='product.html?id=${p.id}'">
        <div class="card-media">
          <span class="badge-type">${p.type}</span>
          <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x750/0a2418/d4af37?text=Tavesha'"/>
        </div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p class="desc">${p.desc}</p>
          <div class="card-meta">
            <span class="price">${p.price}</span>
            <a href="${buildBookingMailto(p)}" class="book-btn" onclick="event.stopPropagation();showToast('✉ Opening email...')">Book ✉</a>
          </div>
        </div>
      </article>`
    )
    .join("");
}

function initCatalog() {
  const searchInput = document.getElementById("searchInput");
  const filterGroup = document.getElementById("filterGroup");
  const sortSelect = document.getElementById("sortSelect");

  const params = new URLSearchParams(location.search);
  const urlFilter = params.get("filter");
  if (urlFilter) state.filter = urlFilter;

  filterGroup.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === state.filter);
    chip.addEventListener("click", () => {
      state.filter = chip.dataset.filter;
      filterGroup.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderGrid();
    });
  });

  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    renderGrid();
  });

  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderGrid();
    });
  }

  renderGrid();
}