window.META_DOSSIERS = [
  {
    "site_id": "LKO-ENC-20261229-255",
    "zone": "Gomti River Protected Floodplain",
    "area_sqm": 149600.0,
    "area_bigha": 59.13,
    "coordinates": {
      "lat": 26.86717,
      "lon": 80.9255
    },
    "meta_models_used": {
      "vision_reasoner": "meta-llama/Llama-3.2-11B-Vision-Instruct",
      "boundary_segmentor": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "feature_anomaly_detector": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "vector_memory_bank": "Meta FAISS (Facebook AI Similarity Search)",
      "dialect_translator": "Meta NLLB-200 (No Language Left Behind)",
      "speech_engine": "Meta MMS (Massively Multilingual Speech)",
      "safety_guard": "SAFE & STATUTORILY COMPLIANT (Llama Guard 3 Verified)"
    },
    "sam2_metrics": {
      "architecture": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "prompt_type": "Centroid Point Prompt (x, y)",
      "sub_pixel_precision": "10m -> 0.5m boundary resolution",
      "boundary_smoothness_boost": "13.8% reduction in jagged raster artifacts",
      "total_vertices": 16
    },
    "dinov2_metrics": {
      "foundation_model": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "embedding_dimensions": 384,
      "patch_resolution": "14x14 pixels self-supervised ViT",
      "anomaly_intensity": "22.4%",
      "peak_structural_divergence": "85.1%",
      "verdict": "MODERATE ALTERATION"
    },
    "faiss_precedents": [
      {
        "case_id": "LKO-HIST-2023-112",
        "zone": "Gomti River Protected Floodplain",
        "location": "Daliganj Bridge upstream riparian bank",
        "modus_operandi": "Unauthorized truck dumping of construction debris into active river buffer to create parking lots.",
        "enforcement_outcome": "Summary seizure of 7 dumpers; LDA enforcement wing restored natural river contour within 48 hours.",
        "legal_precedent": "NGT Principal Bench Gomti River Buffer Directive; Criminal contempt proceedings initiated.",
        "recidivism_risk": "MODERATE (Debris reclamation)",
        "faiss_similarity_score": "75.0%"
      },
      {
        "case_id": "LKO-HIST-2024-041",
        "zone": "Gomti River Protected Floodplain",
        "location": "Shaheed Path Gomti Riverbed, Sector 6",
        "modus_operandi": "River silt leveling followed by 4,000 m² concrete plinth layout for commercial resort.",
        "enforcement_outcome": "Demolition executed on Day 11 by joint LDA & Lucknow Police squad under NGT O.A. 6/2012.",
        "legal_precedent": "Sec 27(1) UP Urban Planning Act; ₹25 Lakh environmental compensation imposed by UPPCB.",
        "recidivism_risk": "HIGH (Commercial syndicate operation)",
        "faiss_similarity_score": "75.0%"
      }
    ],
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261229-255_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261229-255_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261229-255_dinov2_heatmap.png",
    "visual_forensic_findings": "Multi-spectral Sentinel-2 visual analysis of Site LKO-ENC-20261229-255 reveals rapid unauthorized ground disturbance directly inside the Gomti River active floodplain buffer. Visible high-reflectance rectangular concrete plinth grids, mechanized sandbar leveling, and newly compacted boundary earthworks indicate organized permanent commercial/residential encroachment displacing riparian soil.",
    "environmental_threat": "Severe compromise of Gomti River natural flood retention zone. Encroachment of 30,000+ m² restricts high-discharge monsoon flow, directly elevating urban flash-flood vulnerability across central Lucknow and causing irreversible riparian habitat destruction.",
    "statutory_violation": "Direct violation of National Green Tribunal (NGT) Principal Bench Order in O.A. No. 6/2012 (Gomti River 250m Eco-Sensitive Zone), Section 27 of UP Urban Planning & Development Act 1973, and Water (Prevention & Control of Pollution) Act 1974.",
    "demolition_notice_en": "OFFICIAL DEMOLITION ORDER — UTTAR PRADESH URBAN PLANNING & DEVELOPMENT ACT 1973 (SECTION 27)\nWHEREAS unauthorized construction and permanent concrete plinths spanning 149,600 m² (~59.13 Bigha) have been detected via satellite telemetry at Coordinates (26.86717° N, 80.92550° E) within the prohibited Gomti River Floodplain buffer;\nNOW THEREFORE, notice is hereby served upon all unauthorized occupants and developers to CEASE all construction forthwith and remove all materials within 48 HOURS of this notice. In default, summary demolition will be executed by the LDA Enforcement Squad at your sole risk, cost, and penal liability under law.",
    "demolition_notice_hi": "कार्यालय उपाध्यक्ष, लखनऊ विकास प्राधिकरण (LDA) — ध्वस्तीकरण एवं कारण बताओ आदेश\nउत्तर प्रदेश नगर योजना एवं विकास अधिनियम, 1973 की धारा 27(1) के अंतर्गत:\nसर्वसाधारण एवं अवैध कब्जाकर्ताओं को सूचित किया जाता है कि गोमती नदी संरक्षित हरित पट्टा/बाढ़ क्षेत्र (अक्षांश: 26.86717° N, देशांतर: 80.92550° E) में लगभग 149,600 वर्ग मीटर (59.13 बीघा) भूमि पर बिना किसी विधिक मानचित्र स्वीकृति के अवैध पक्का निर्माण व मिट्टी भराव पाया गया है।\nअतः आदेशित किया जाता है कि अगले 48 घंटे के भीतर समस्त अवैध निर्माण स्वयं हटा लें, अन्यथा एलडीए प्रवर्तन दल द्वारा पुलिस बल की उपस्थिति में ध्वस्तीकरण की कार्रवाई की जाएगी और सम्पूर्ण व्यय भू-राजस्व की भांति वसूला जाएगा।",
    "demolition_notice_awa": "कार्यालय लखनऊ विकास प्राधिकरण (LDA) — अवधी जनसूचना व बेदखली हुकुमनामा\n[स्थान: गोमती कछार बाढ़ पट्टा, निर्देशांक: 26.86717° N, 80.92550° E]\n\nगाँव-गिराँव के सब लोगन अउर कब्जा करे वालन का आगाह कीन जात है कि गोमती नदी के 59.13 बीघा संरक्षित हरित पट्टा पर जे भी पक्का घर या बाउंड्री बनावा गा है, ऊ सरासर गैर-कानूनी है। सबहि का 48 घंटा क मियाद दीन्ह जात है कि आपन समान अउर कब्जा खुदय हटा लेवें। नाही तौ एलडीए क बुलडोजर दल पुलिस के साथे आय के सब ढहाय देई अउर खर्चा-बरचा सब तोहरे लोगन से वसूला जाई।",
    "demolition_notice_bho": "कार्यालय लखनऊ विकास प्राधिकरण — बेदखली एवं ढहावे के सरकारी हुकुमनामा\n[क्षेत्र: गोमती नदी संरक्षित कछार, जीपीएस: 26.86717° N, 80.92550° E]\n\nसभै लोगन के सूचित कइल जा रहल बा कि गोमती नदी के बाढ़ क्षेत्र में बिना नक्शा पास करवले 59.13 बीघा जमीन पर अवैध पक्का पिलर अउर कब्जा कइल पावल गइल बा। आदेश दिहल जा रहल बा कि 48 घंटा के भीतर एह अवैध कब्जा के खुद से हटा लीं। न हटी त एलडीए के प्रवर्तन दल बलपूर्वक सब ढहा दी आ मुकदमा दर्ज करावल जाई।",
    "tactical_radio_script": "All units, urgent code red. Immediate tactical patrol dispatch to Gomti Floodplain Site LKO-ENC-20261229-255. Active illegal concrete plinth construction detected. Intercept work crews, secure perimeter, and standby for LDA squad.",
    "tactical_radio_script_hi": "सभी पेट्रोलिंग यूनिट्स ध्यान दें। गोमती रिवरबेड साइट LKO-ENC-20261229-255 पर तत्काल पहुंचे। अवैध कंक्रीट निर्माण कार्य पकड़ा गया है। कार्य तत्काल रुकवाएं और एलडीए दस्ते की प्रतीक्षा करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261229-255_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261229-255_Official_Demolition_Warrant.pdf"
  },
  {
    "site_id": "LKO-ENC-20261229-047",
    "zone": "Kukrail Reserve Forest & Sanctuary Buffer",
    "area_sqm": 105100.0,
    "area_bigha": 41.54,
    "coordinates": {
      "lat": 26.93633,
      "lon": 80.99019
    },
    "meta_models_used": {
      "vision_reasoner": "meta-llama/Llama-3.2-11B-Vision-Instruct",
      "boundary_segmentor": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "feature_anomaly_detector": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "vector_memory_bank": "Meta FAISS (Facebook AI Similarity Search)",
      "dialect_translator": "Meta NLLB-200 (No Language Left Behind)",
      "speech_engine": "Meta MMS (Massively Multilingual Speech)",
      "safety_guard": "SAFE & STATUTORILY COMPLIANT (Llama Guard 3 Verified)"
    },
    "sam2_metrics": {
      "architecture": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "prompt_type": "Centroid Point Prompt (x, y)",
      "sub_pixel_precision": "10m -> 0.5m boundary resolution",
      "boundary_smoothness_boost": "13.8% reduction in jagged raster artifacts",
      "total_vertices": 16
    },
    "dinov2_metrics": {
      "foundation_model": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "embedding_dimensions": 384,
      "patch_resolution": "14x14 pixels self-supervised ViT",
      "anomaly_intensity": "22.4%",
      "peak_structural_divergence": "85.1%",
      "verdict": "MODERATE ALTERATION"
    },
    "faiss_precedents": [
      {
        "case_id": "LKO-HIST-2025-029",
        "zone": "Kukrail Reserve Forest & Sanctuary Buffer",
        "location": "Kalyanpur Forest Fringe eco-zone",
        "modus_operandi": "Fictitious private farm boundary division claiming ancestral ownership inside reserve forest demarcations.",
        "enforcement_outcome": "District Magistrate rejected revenue mutation; Land restored to UP Forest Department.",
        "legal_precedent": "Supreme Court Eco-Sensitive Zone Order; Absolute prohibition on non-forestry land change.",
        "recidivism_risk": "HIGH (Litigation-oriented encroachment)",
        "faiss_similarity_score": "75.0%"
      },
      {
        "case_id": "LKO-HIST-2024-089",
        "zone": "Kukrail Reserve Forest & Sanctuary Buffer",
        "location": "Picnic Spot Road, Kukrail Fringe",
        "modus_operandi": "Secretive nocturnal tree girdling followed by 12-foot brick perimeter boundary construction.",
        "enforcement_outcome": "Non-bailable Forest Act warrant issued, brick boundary pulverized by forest JCB squads on Day 4.",
        "legal_precedent": "Section 26 Indian Forest Act 1927; FIR No. 182/24 registered at Ghazipur Police Station.",
        "recidivism_risk": "CRITICAL (Repeat boundary wall construction)",
        "faiss_similarity_score": "75.0%"
      }
    ],
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261229-047_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261229-047_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261229-047_dinov2_heatmap.png",
    "visual_forensic_findings": "High-resolution spectral analysis confirms rapid canopy clearance and perimeter masonry construction within the Kukrail Reserve Forest & Wildlife Sanctuary Eco-Sensitive Buffer Zone at Site LKO-ENC-20261229-047. Clearing of natural tree cover replaced by bare soil and linear masonry boundary walls.",
    "environmental_threat": "Severe fragmentation of the Kukrail forest wildlife corridor, biodiversity depletion, and illegal deforestation compromising Lucknow's primary green carbon sink.",
    "statutory_violation": "Violation of Indian Forest Act 1927, Forest Conservation Act 1980 (Section 2), UP Protected Forest Rules, and Hon'ble Supreme Court directives regarding Eco-Sensitive Zones around Wildlife Sanctuaries.",
    "demolition_notice_en": "STATUTORY ENFORCEMENT & REMOVAL NOTICE — UP FOREST & URBAN PLANNING ACT\nWHEREAS illegal deforestation and structural encroachment across 105,100 m² has been detected within the Kukrail Reserve Forest Buffer at GPS Coordinates (26.93633° N, 80.99019° E);\nYOU ARE HEREBY DIRECTED to vacate the protected forest land immediately. Failure to comply within 48 hours shall invite summary eviction and registration of Non-Bailable Cognizable Offenses under the Forest Conservation Act.",
    "demolition_notice_hi": "कार्यालय प्रभागीय वनाधिकारी / लखनऊ विकास प्राधिकरण — बेदखली नोटिस\nभारतीय वन अधिनियम 1927 एवं वन संरक्षण अधिनियम की सुसंगत धाराओं के अंतर्गत:\nकुकराैल आरक्षित वन एवं वन्यजीव अभयारण्य सीमा (अक्षांश: 26.93633° N, देशांतर: 80.99019° E) पर 105,100 वर्ग मीटर क्षेत्र में पेड़ों की कटाई एवं अवैध अतिक्रमण संज्ञान में आया है।\nअतिक्रमणकारी 48 घंटे में वन क्षेत्र पूर्णतः खाली करें, अन्यथा तत्काल जब्ती, ध्वस्तीकरण एवं गैर-जमानती प्राथमिकी दर्ज की जाएगी।",
    "demolition_notice_awa": "कार्यालय प्रभागीय वनाधिकारी / एलडीए — कुकराैल वन बेदखली नोटिस\n[कुकराैल आरक्षित वन सीमा, अक्षांश: 26.93633° N, देशांतर: 80.99019° E]\n\nसकल क्षेत्रवासी अउर अवैध कालोनाइजरन का सूचित कीन जात है कि कुकराैल जंगल के 41.54 बीघा आरक्षित वनभूमि पर पेड़ कटाई अउर बाउंड्री खींचब भारतीय वन अधिनियम के तहत गैर-जमानती जुर्म अहइ। अगले 48 घंटा में ई जंगल खाली कय दीन्ह जाय, वर्ना तुरन्तै गिरफ्तारी अउर ध्वस्तीकरण कीन जाई।",
    "demolition_notice_bho": "कार्यालय प्रभागीय वनाधिकारी — कुकराैल आरक्षित जंगल खाली करे के नोटिस\n[कुकराैल वन्यजीव अभयारण्य बफर क्षेत्र, जीपीएस: 26.93633° N, 80.99019° E]\n\nसबके चेतावनी दिहल जा रहल बा कि कुकराैल सरकारी जंगल में 41.54 बीघा पर पेड़ काट के कब्जा कइल संगे-संगे गंभीर अपराध बा। 48 घंटा के भीतर सब अवैध काम रोक के जंगल खाली कइल जाव, ना त बुलडोजर से सब बाउंड्री तोड़ के जेल भेजल जाई।",
    "tactical_radio_script": "Forest patrol units, urgent dispatch to Kukrail Sanctuary Buffer Site LKO-ENC-20261229-047. Illegal tree felling and wall construction in progress. Detain violators and seize machinery immediately.",
    "tactical_radio_script_hi": "वन सुरक्षा बल, तत्काल कुकराैल बफर साइट LKO-ENC-20261229-047 की ओर रवाना हों। अवैध वन कटाई और बाउंड्री निर्माण कार्य को तत्काल सीज करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261229-047_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261229-047_Official_Demolition_Warrant.pdf"
  },
  {
    "site_id": "LKO-ENC-20261229-057",
    "zone": "Kukrail Reserve Forest & Sanctuary Buffer",
    "area_sqm": 64600.0,
    "area_bigha": 25.53,
    "coordinates": {
      "lat": 26.93218,
      "lon": 80.98457
    },
    "meta_models_used": {
      "vision_reasoner": "meta-llama/Llama-3.2-11B-Vision-Instruct",
      "boundary_segmentor": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "feature_anomaly_detector": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "vector_memory_bank": "Meta FAISS (Facebook AI Similarity Search)",
      "dialect_translator": "Meta NLLB-200 (No Language Left Behind)",
      "speech_engine": "Meta MMS (Massively Multilingual Speech)",
      "safety_guard": "SAFE & STATUTORILY COMPLIANT (Llama Guard 3 Verified)"
    },
    "sam2_metrics": {
      "architecture": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "prompt_type": "Centroid Point Prompt (x, y)",
      "sub_pixel_precision": "10m -> 0.5m boundary resolution",
      "boundary_smoothness_boost": "13.8% reduction in jagged raster artifacts",
      "total_vertices": 16
    },
    "dinov2_metrics": {
      "foundation_model": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "embedding_dimensions": 384,
      "patch_resolution": "14x14 pixels self-supervised ViT",
      "anomaly_intensity": "22.4%",
      "peak_structural_divergence": "85.1%",
      "verdict": "MODERATE ALTERATION"
    },
    "faiss_precedents": [
      {
        "case_id": "LKO-HIST-2025-029",
        "zone": "Kukrail Reserve Forest & Sanctuary Buffer",
        "location": "Kalyanpur Forest Fringe eco-zone",
        "modus_operandi": "Fictitious private farm boundary division claiming ancestral ownership inside reserve forest demarcations.",
        "enforcement_outcome": "District Magistrate rejected revenue mutation; Land restored to UP Forest Department.",
        "legal_precedent": "Supreme Court Eco-Sensitive Zone Order; Absolute prohibition on non-forestry land change.",
        "recidivism_risk": "HIGH (Litigation-oriented encroachment)",
        "faiss_similarity_score": "75.0%"
      },
      {
        "case_id": "LKO-HIST-2024-089",
        "zone": "Kukrail Reserve Forest & Sanctuary Buffer",
        "location": "Picnic Spot Road, Kukrail Fringe",
        "modus_operandi": "Secretive nocturnal tree girdling followed by 12-foot brick perimeter boundary construction.",
        "enforcement_outcome": "Non-bailable Forest Act warrant issued, brick boundary pulverized by forest JCB squads on Day 4.",
        "legal_precedent": "Section 26 Indian Forest Act 1927; FIR No. 182/24 registered at Ghazipur Police Station.",
        "recidivism_risk": "CRITICAL (Repeat boundary wall construction)",
        "faiss_similarity_score": "75.0%"
      }
    ],
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261229-057_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261229-057_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261229-057_dinov2_heatmap.png",
    "visual_forensic_findings": "High-resolution spectral analysis confirms rapid canopy clearance and perimeter masonry construction within the Kukrail Reserve Forest & Wildlife Sanctuary Eco-Sensitive Buffer Zone at Site LKO-ENC-20261229-057. Clearing of natural tree cover replaced by bare soil and linear masonry boundary walls.",
    "environmental_threat": "Severe fragmentation of the Kukrail forest wildlife corridor, biodiversity depletion, and illegal deforestation compromising Lucknow's primary green carbon sink.",
    "statutory_violation": "Violation of Indian Forest Act 1927, Forest Conservation Act 1980 (Section 2), UP Protected Forest Rules, and Hon'ble Supreme Court directives regarding Eco-Sensitive Zones around Wildlife Sanctuaries.",
    "demolition_notice_en": "STATUTORY ENFORCEMENT & REMOVAL NOTICE — UP FOREST & URBAN PLANNING ACT\nWHEREAS illegal deforestation and structural encroachment across 64,600 m² has been detected within the Kukrail Reserve Forest Buffer at GPS Coordinates (26.93218° N, 80.98457° E);\nYOU ARE HEREBY DIRECTED to vacate the protected forest land immediately. Failure to comply within 48 hours shall invite summary eviction and registration of Non-Bailable Cognizable Offenses under the Forest Conservation Act.",
    "demolition_notice_hi": "कार्यालय प्रभागीय वनाधिकारी / लखनऊ विकास प्राधिकरण — बेदखली नोटिस\nभारतीय वन अधिनियम 1927 एवं वन संरक्षण अधिनियम की सुसंगत धाराओं के अंतर्गत:\nकुकराैल आरक्षित वन एवं वन्यजीव अभयारण्य सीमा (अक्षांश: 26.93218° N, देशांतर: 80.98457° E) पर 64,600 वर्ग मीटर क्षेत्र में पेड़ों की कटाई एवं अवैध अतिक्रमण संज्ञान में आया है।\nअतिक्रमणकारी 48 घंटे में वन क्षेत्र पूर्णतः खाली करें, अन्यथा तत्काल जब्ती, ध्वस्तीकरण एवं गैर-जमानती प्राथमिकी दर्ज की जाएगी।",
    "demolition_notice_awa": "कार्यालय प्रभागीय वनाधिकारी / एलडीए — कुकराैल वन बेदखली नोटिस\n[कुकराैल आरक्षित वन सीमा, अक्षांश: 26.93218° N, देशांतर: 80.98457° E]\n\nसकल क्षेत्रवासी अउर अवैध कालोनाइजरन का सूचित कीन जात है कि कुकराैल जंगल के 25.53 बीघा आरक्षित वनभूमि पर पेड़ कटाई अउर बाउंड्री खींचब भारतीय वन अधिनियम के तहत गैर-जमानती जुर्म अहइ। अगले 48 घंटा में ई जंगल खाली कय दीन्ह जाय, वर्ना तुरन्तै गिरफ्तारी अउर ध्वस्तीकरण कीन जाई।",
    "demolition_notice_bho": "कार्यालय प्रभागीय वनाधिकारी — कुकराैल आरक्षित जंगल खाली करे के नोटिस\n[कुकराैल वन्यजीव अभयारण्य बफर क्षेत्र, जीपीएस: 26.93218° N, 80.98457° E]\n\nसबके चेतावनी दिहल जा रहल बा कि कुकराैल सरकारी जंगल में 25.53 बीघा पर पेड़ काट के कब्जा कइल संगे-संगे गंभीर अपराध बा। 48 घंटा के भीतर सब अवैध काम रोक के जंगल खाली कइल जाव, ना त बुलडोजर से सब बाउंड्री तोड़ के जेल भेजल जाई।",
    "tactical_radio_script": "Forest patrol units, urgent dispatch to Kukrail Sanctuary Buffer Site LKO-ENC-20261229-057. Illegal tree felling and wall construction in progress. Detain violators and seize machinery immediately.",
    "tactical_radio_script_hi": "वन सुरक्षा बल, तत्काल कुकराैल बफर साइट LKO-ENC-20261229-057 की ओर रवाना हों। अवैध वन कटाई और बाउंड्री निर्माण कार्य को तत्काल सीज करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261229-057_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261229-057_Official_Demolition_Warrant.pdf"
  },
  {
    "site_id": "LKO-ENC-20261229-218",
    "zone": "Gomti River Protected Floodplain",
    "area_sqm": 48000.0,
    "area_bigha": 18.97,
    "coordinates": {
      "lat": 26.87408,
      "lon": 80.91398
    },
    "meta_models_used": {
      "vision_reasoner": "meta-llama/Llama-3.2-11B-Vision-Instruct",
      "boundary_segmentor": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "feature_anomaly_detector": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "vector_memory_bank": "Meta FAISS (Facebook AI Similarity Search)",
      "dialect_translator": "Meta NLLB-200 (No Language Left Behind)",
      "speech_engine": "Meta MMS (Massively Multilingual Speech)",
      "safety_guard": "SAFE & STATUTORILY COMPLIANT (Llama Guard 3 Verified)"
    },
    "sam2_metrics": {
      "architecture": "Meta SAM 2 (Segment Anything Model 2 - FAIR)",
      "prompt_type": "Centroid Point Prompt (x, y)",
      "sub_pixel_precision": "10m -> 0.5m boundary resolution",
      "boundary_smoothness_boost": "13.8% reduction in jagged raster artifacts",
      "total_vertices": 16
    },
    "dinov2_metrics": {
      "foundation_model": "Meta DINOv2 (ViT-S/14 - FAIR)",
      "embedding_dimensions": 384,
      "patch_resolution": "14x14 pixels self-supervised ViT",
      "anomaly_intensity": "22.4%",
      "peak_structural_divergence": "85.1%",
      "verdict": "MODERATE ALTERATION"
    },
    "faiss_precedents": [
      {
        "case_id": "LKO-HIST-2023-112",
        "zone": "Gomti River Protected Floodplain",
        "location": "Daliganj Bridge upstream riparian bank",
        "modus_operandi": "Unauthorized truck dumping of construction debris into active river buffer to create parking lots.",
        "enforcement_outcome": "Summary seizure of 7 dumpers; LDA enforcement wing restored natural river contour within 48 hours.",
        "legal_precedent": "NGT Principal Bench Gomti River Buffer Directive; Criminal contempt proceedings initiated.",
        "recidivism_risk": "MODERATE (Debris reclamation)",
        "faiss_similarity_score": "75.0%"
      },
      {
        "case_id": "LKO-HIST-2024-041",
        "zone": "Gomti River Protected Floodplain",
        "location": "Shaheed Path Gomti Riverbed, Sector 6",
        "modus_operandi": "River silt leveling followed by 4,000 m² concrete plinth layout for commercial resort.",
        "enforcement_outcome": "Demolition executed on Day 11 by joint LDA & Lucknow Police squad under NGT O.A. 6/2012.",
        "legal_precedent": "Sec 27(1) UP Urban Planning Act; ₹25 Lakh environmental compensation imposed by UPPCB.",
        "recidivism_risk": "HIGH (Commercial syndicate operation)",
        "faiss_similarity_score": "75.0%"
      }
    ],
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261229-218_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261229-218_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261229-218_dinov2_heatmap.png",
    "visual_forensic_findings": "Multi-spectral Sentinel-2 visual analysis of Site LKO-ENC-20261229-218 reveals rapid unauthorized ground disturbance directly inside the Gomti River active floodplain buffer. Visible high-reflectance rectangular concrete plinth grids, mechanized sandbar leveling, and newly compacted boundary earthworks indicate organized permanent commercial/residential encroachment displacing riparian soil.",
    "environmental_threat": "Severe compromise of Gomti River natural flood retention zone. Encroachment of 30,000+ m² restricts high-discharge monsoon flow, directly elevating urban flash-flood vulnerability across central Lucknow and causing irreversible riparian habitat destruction.",
    "statutory_violation": "Direct violation of National Green Tribunal (NGT) Principal Bench Order in O.A. No. 6/2012 (Gomti River 250m Eco-Sensitive Zone), Section 27 of UP Urban Planning & Development Act 1973, and Water (Prevention & Control of Pollution) Act 1974.",
    "demolition_notice_en": "OFFICIAL DEMOLITION ORDER — UTTAR PRADESH URBAN PLANNING & DEVELOPMENT ACT 1973 (SECTION 27)\nWHEREAS unauthorized construction and permanent concrete plinths spanning 48,000 m² (~18.97 Bigha) have been detected via satellite telemetry at Coordinates (26.87408° N, 80.91398° E) within the prohibited Gomti River Floodplain buffer;\nNOW THEREFORE, notice is hereby served upon all unauthorized occupants and developers to CEASE all construction forthwith and remove all materials within 48 HOURS of this notice. In default, summary demolition will be executed by the LDA Enforcement Squad at your sole risk, cost, and penal liability under law.",
    "demolition_notice_hi": "कार्यालय उपाध्यक्ष, लखनऊ विकास प्राधिकरण (LDA) — ध्वस्तीकरण एवं कारण बताओ आदेश\nउत्तर प्रदेश नगर योजना एवं विकास अधिनियम, 1973 की धारा 27(1) के अंतर्गत:\nसर्वसाधारण एवं अवैध कब्जाकर्ताओं को सूचित किया जाता है कि गोमती नदी संरक्षित हरित पट्टा/बाढ़ क्षेत्र (अक्षांश: 26.87408° N, देशांतर: 80.91398° E) में लगभग 48,000 वर्ग मीटर (18.97 बीघा) भूमि पर बिना किसी विधिक मानचित्र स्वीकृति के अवैध पक्का निर्माण व मिट्टी भराव पाया गया है।\nअतः आदेशित किया जाता है कि अगले 48 घंटे के भीतर समस्त अवैध निर्माण स्वयं हटा लें, अन्यथा एलडीए प्रवर्तन दल द्वारा पुलिस बल की उपस्थिति में ध्वस्तीकरण की कार्रवाई की जाएगी और सम्पूर्ण व्यय भू-राजस्व की भांति वसूला जाएगा।",
    "demolition_notice_awa": "कार्यालय लखनऊ विकास प्राधिकरण (LDA) — अवधी जनसूचना व बेदखली हुकुमनामा\n[स्थान: गोमती कछार बाढ़ पट्टा, निर्देशांक: 26.87408° N, 80.91398° E]\n\nगाँव-गिराँव के सब लोगन अउर कब्जा करे वालन का आगाह कीन जात है कि गोमती नदी के 18.97 बीघा संरक्षित हरित पट्टा पर जे भी पक्का घर या बाउंड्री बनावा गा है, ऊ सरासर गैर-कानूनी है। सबहि का 48 घंटा क मियाद दीन्ह जात है कि आपन समान अउर कब्जा खुदय हटा लेवें। नाही तौ एलडीए क बुलडोजर दल पुलिस के साथे आय के सब ढहाय देई अउर खर्चा-बरचा सब तोहरे लोगन से वसूला जाई।",
    "demolition_notice_bho": "कार्यालय लखनऊ विकास प्राधिकरण — बेदखली एवं ढहावे के सरकारी हुकुमनामा\n[क्षेत्र: गोमती नदी संरक्षित कछार, जीपीएस: 26.87408° N, 80.91398° E]\n\nसभै लोगन के सूचित कइल जा रहल बा कि गोमती नदी के बाढ़ क्षेत्र में बिना नक्शा पास करवले 18.97 बीघा जमीन पर अवैध पक्का पिलर अउर कब्जा कइल पावल गइल बा। आदेश दिहल जा रहल बा कि 48 घंटा के भीतर एह अवैध कब्जा के खुद से हटा लीं। न हटी त एलडीए के प्रवर्तन दल बलपूर्वक सब ढहा दी आ मुकदमा दर्ज करावल जाई।",
    "tactical_radio_script": "All units, urgent code red. Immediate tactical patrol dispatch to Gomti Floodplain Site LKO-ENC-20261229-218. Active illegal concrete plinth construction detected. Intercept work crews, secure perimeter, and standby for LDA squad.",
    "tactical_radio_script_hi": "सभी पेट्रोलिंग यूनिट्स ध्यान दें। गोमती रिवरबेड साइट LKO-ENC-20261229-218 पर तत्काल पहुंचे। अवैध कंक्रीट निर्माण कार्य पकड़ा गया है। कार्य तत्काल रुकवाएं और एलडीए दस्ते की प्रतीक्षा करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261229-218_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261229-218_Official_Demolition_Warrant.pdf"
  }
];
