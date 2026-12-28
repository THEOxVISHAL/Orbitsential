window.META_DOSSIERS = [
  {
    "site_id": "LKO-ENC-20261228-102",
    "zone": "Gomti River Protected Floodplain",
    "area_sqm": 216800.0,
    "area_bigha": 85.69,
    "coordinates": {
      "lat": 26.92925,
      "lon": 80.85585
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
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261228-102_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261228-102_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261228-102_dinov2_heatmap.png",
    "visual_forensic_findings": "Multi-spectral Sentinel-2 visual analysis of Site LKO-ENC-20261228-102 reveals rapid unauthorized ground disturbance directly inside the Gomti River active floodplain buffer. Visible high-reflectance rectangular concrete plinth grids, mechanized sandbar leveling, and newly compacted boundary earthworks indicate organized permanent commercial/residential encroachment displacing riparian soil.",
    "environmental_threat": "Severe compromise of Gomti River natural flood retention zone. Encroachment of 30,000+ m² restricts high-discharge monsoon flow, directly elevating urban flash-flood vulnerability across central Lucknow and causing irreversible riparian habitat destruction.",
    "statutory_violation": "Direct violation of National Green Tribunal (NGT) Principal Bench Order in O.A. No. 6/2012 (Gomti River 250m Eco-Sensitive Zone), Section 27 of UP Urban Planning & Development Act 1973, and Water (Prevention & Control of Pollution) Act 1974.",
    "demolition_notice_en": "OFFICIAL DEMOLITION ORDER — UTTAR PRADESH URBAN PLANNING & DEVELOPMENT ACT 1973 (SECTION 27)\nWHEREAS unauthorized construction and permanent concrete plinths spanning 216,800 m² (~85.69 Bigha) have been detected via satellite telemetry at Coordinates (26.92925° N, 80.85585° E) within the prohibited Gomti River Floodplain buffer;\nNOW THEREFORE, notice is hereby served upon all unauthorized occupants and developers to CEASE all construction forthwith and remove all materials within 48 HOURS of this notice. In default, summary demolition will be executed by the LDA Enforcement Squad at your sole risk, cost, and penal liability under law.",
    "demolition_notice_hi": "कार्यालय उपाध्यक्ष, लखनऊ विकास प्राधिकरण (LDA) — ध्वस्तीकरण एवं कारण बताओ आदेश\nउत्तर प्रदेश नगर योजना एवं विकास अधिनियम, 1973 की धारा 27(1) के अंतर्गत:\nसर्वसाधारण एवं अवैध कब्जाकर्ताओं को सूचित किया जाता है कि गोमती नदी संरक्षित हरित पट्टा/बाढ़ क्षेत्र (अक्षांश: 26.92925° N, देशांतर: 80.85585° E) में लगभग 216,800 वर्ग मीटर (85.69 बीघा) भूमि पर बिना किसी विधिक मानचित्र स्वीकृति के अवैध पक्का निर्माण व मिट्टी भराव पाया गया है।\nअतः आदेशित किया जाता है कि अगले 48 घंटे के भीतर समस्त अवैध निर्माण स्वयं हटा लें, अन्यथा एलडीए प्रवर्तन दल द्वारा पुलिस बल की उपस्थिति में ध्वस्तीकरण की कार्रवाई की जाएगी और सम्पूर्ण व्यय भू-राजस्व की भांति वसूला जाएगा।",
    "demolition_notice_awa": "कार्यालय लखनऊ विकास प्राधिकरण (LDA) — अवधी जनसूचना व बेदखली हुकुमनामा\n[स्थान: गोमती कछार बाढ़ पट्टा, निर्देशांक: 26.92925° N, 80.85585° E]\n\nगाँव-गिराँव के सब लोगन अउर कब्जा करे वालन का आगाह कीन जात है कि गोमती नदी के 85.69 बीघा संरक्षित हरित पट्टा पर जे भी पक्का घर या बाउंड्री बनावा गा है, ऊ सरासर गैर-कानूनी है। सबहि का 48 घंटा क मियाद दीन्ह जात है कि आपन समान अउर कब्जा खुदय हटा लेवें। नाही तौ एलडीए क बुलडोजर दल पुलिस के साथे आय के सब ढहाय देई अउर खर्चा-बरचा सब तोहरे लोगन से वसूला जाई।",
    "demolition_notice_bho": "कार्यालय लखनऊ विकास प्राधिकरण — बेदखली एवं ढहावे के सरकारी हुकुमनामा\n[क्षेत्र: गोमती नदी संरक्षित कछार, जीपीएस: 26.92925° N, 80.85585° E]\n\nसभै लोगन के सूचित कइल जा रहल बा कि गोमती नदी के बाढ़ क्षेत्र में बिना नक्शा पास करवले 85.69 बीघा जमीन पर अवैध पक्का पिलर अउर कब्जा कइल पावल गइल बा। आदेश दिहल जा रहल बा कि 48 घंटा के भीतर एह अवैध कब्जा के खुद से हटा लीं। न हटी त एलडीए के प्रवर्तन दल बलपूर्वक सब ढहा दी आ मुकदमा दर्ज करावल जाई।",
    "tactical_radio_script": "All units, urgent code red. Immediate tactical patrol dispatch to Gomti Floodplain Site LKO-ENC-20261228-102. Active illegal concrete plinth construction detected. Intercept work crews, secure perimeter, and standby for LDA squad.",
    "tactical_radio_script_hi": "सभी पेट्रोलिंग यूनिट्स ध्यान दें। गोमती रिवरबेड साइट LKO-ENC-20261228-102 पर तत्काल पहुंचे। अवैध कंक्रीट निर्माण कार्य पकड़ा गया है। कार्य तत्काल रुकवाएं और एलडीए दस्ते की प्रतीक्षा करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261228-102_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261228-102_Official_Demolition_Warrant.pdf"
  },
  {
    "site_id": "LKO-ENC-20261228-103",
    "zone": "Gomti River Protected Floodplain",
    "area_sqm": 216800.0,
    "area_bigha": 85.69,
    "coordinates": {
      "lat": 26.92925,
      "lon": 80.85585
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
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261228-103_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261228-103_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261228-103_dinov2_heatmap.png",
    "visual_forensic_findings": "Multi-spectral Sentinel-2 visual analysis of Site LKO-ENC-20261228-103 reveals rapid unauthorized ground disturbance directly inside the Gomti River active floodplain buffer. Visible high-reflectance rectangular concrete plinth grids, mechanized sandbar leveling, and newly compacted boundary earthworks indicate organized permanent commercial/residential encroachment displacing riparian soil.",
    "environmental_threat": "Severe compromise of Gomti River natural flood retention zone. Encroachment of 30,000+ m² restricts high-discharge monsoon flow, directly elevating urban flash-flood vulnerability across central Lucknow and causing irreversible riparian habitat destruction.",
    "statutory_violation": "Direct violation of National Green Tribunal (NGT) Principal Bench Order in O.A. No. 6/2012 (Gomti River 250m Eco-Sensitive Zone), Section 27 of UP Urban Planning & Development Act 1973, and Water (Prevention & Control of Pollution) Act 1974.",
    "demolition_notice_en": "OFFICIAL DEMOLITION ORDER — UTTAR PRADESH URBAN PLANNING & DEVELOPMENT ACT 1973 (SECTION 27)\nWHEREAS unauthorized construction and permanent concrete plinths spanning 216,800 m² (~85.69 Bigha) have been detected via satellite telemetry at Coordinates (26.92925° N, 80.85585° E) within the prohibited Gomti River Floodplain buffer;\nNOW THEREFORE, notice is hereby served upon all unauthorized occupants and developers to CEASE all construction forthwith and remove all materials within 48 HOURS of this notice. In default, summary demolition will be executed by the LDA Enforcement Squad at your sole risk, cost, and penal liability under law.",
    "demolition_notice_hi": "कार्यालय उपाध्यक्ष, लखनऊ विकास प्राधिकरण (LDA) — ध्वस्तीकरण एवं कारण बताओ आदेश\nउत्तर प्रदेश नगर योजना एवं विकास अधिनियम, 1973 की धारा 27(1) के अंतर्गत:\nसर्वसाधारण एवं अवैध कब्जाकर्ताओं को सूचित किया जाता है कि गोमती नदी संरक्षित हरित पट्टा/बाढ़ क्षेत्र (अक्षांश: 26.92925° N, देशांतर: 80.85585° E) में लगभग 216,800 वर्ग मीटर (85.69 बीघा) भूमि पर बिना किसी विधिक मानचित्र स्वीकृति के अवैध पक्का निर्माण व मिट्टी भराव पाया गया है।\nअतः आदेशित किया जाता है कि अगले 48 घंटे के भीतर समस्त अवैध निर्माण स्वयं हटा लें, अन्यथा एलडीए प्रवर्तन दल द्वारा पुलिस बल की उपस्थिति में ध्वस्तीकरण की कार्रवाई की जाएगी और सम्पूर्ण व्यय भू-राजस्व की भांति वसूला जाएगा।",
    "demolition_notice_awa": "कार्यालय लखनऊ विकास प्राधिकरण (LDA) — अवधी जनसूचना व बेदखली हुकुमनामा\n[स्थान: गोमती कछार बाढ़ पट्टा, निर्देशांक: 26.92925° N, 80.85585° E]\n\nगाँव-गिराँव के सब लोगन अउर कब्जा करे वालन का आगाह कीन जात है कि गोमती नदी के 85.69 बीघा संरक्षित हरित पट्टा पर जे भी पक्का घर या बाउंड्री बनावा गा है, ऊ सरासर गैर-कानूनी है। सबहि का 48 घंटा क मियाद दीन्ह जात है कि आपन समान अउर कब्जा खुदय हटा लेवें। नाही तौ एलडीए क बुलडोजर दल पुलिस के साथे आय के सब ढहाय देई अउर खर्चा-बरचा सब तोहरे लोगन से वसूला जाई।",
    "demolition_notice_bho": "कार्यालय लखनऊ विकास प्राधिकरण — बेदखली एवं ढहावे के सरकारी हुकुमनामा\n[क्षेत्र: गोमती नदी संरक्षित कछार, जीपीएस: 26.92925° N, 80.85585° E]\n\nसभै लोगन के सूचित कइल जा रहल बा कि गोमती नदी के बाढ़ क्षेत्र में बिना नक्शा पास करवले 85.69 बीघा जमीन पर अवैध पक्का पिलर अउर कब्जा कइल पावल गइल बा। आदेश दिहल जा रहल बा कि 48 घंटा के भीतर एह अवैध कब्जा के खुद से हटा लीं। न हटी त एलडीए के प्रवर्तन दल बलपूर्वक सब ढहा दी आ मुकदमा दर्ज करावल जाई।",
    "tactical_radio_script": "All units, urgent code red. Immediate tactical patrol dispatch to Gomti Floodplain Site LKO-ENC-20261228-103. Active illegal concrete plinth construction detected. Intercept work crews, secure perimeter, and standby for LDA squad.",
    "tactical_radio_script_hi": "सभी पेट्रोलिंग यूनिट्स ध्यान दें। गोमती रिवरबेड साइट LKO-ENC-20261228-103 पर तत्काल पहुंचे। अवैध कंक्रीट निर्माण कार्य पकड़ा गया है। कार्य तत्काल रुकवाएं और एलडीए दस्ते की प्रतीक्षा करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261228-103_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261228-103_Official_Demolition_Warrant.pdf"
  },
  {
    "site_id": "LKO-ENC-20261228-700",
    "zone": "Gomti River Protected Floodplain",
    "area_sqm": 201800.0,
    "area_bigha": 79.76,
    "coordinates": {
      "lat": 26.80479,
      "lon": 81.02291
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
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261228-700_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261228-700_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261228-700_dinov2_heatmap.png",
    "visual_forensic_findings": "Multi-spectral Sentinel-2 visual analysis of Site LKO-ENC-20261228-700 reveals rapid unauthorized ground disturbance directly inside the Gomti River active floodplain buffer. Visible high-reflectance rectangular concrete plinth grids, mechanized sandbar leveling, and newly compacted boundary earthworks indicate organized permanent commercial/residential encroachment displacing riparian soil.",
    "environmental_threat": "Severe compromise of Gomti River natural flood retention zone. Encroachment of 30,000+ m² restricts high-discharge monsoon flow, directly elevating urban flash-flood vulnerability across central Lucknow and causing irreversible riparian habitat destruction.",
    "statutory_violation": "Direct violation of National Green Tribunal (NGT) Principal Bench Order in O.A. No. 6/2012 (Gomti River 250m Eco-Sensitive Zone), Section 27 of UP Urban Planning & Development Act 1973, and Water (Prevention & Control of Pollution) Act 1974.",
    "demolition_notice_en": "OFFICIAL DEMOLITION ORDER — UTTAR PRADESH URBAN PLANNING & DEVELOPMENT ACT 1973 (SECTION 27)\nWHEREAS unauthorized construction and permanent concrete plinths spanning 201,800 m² (~79.76 Bigha) have been detected via satellite telemetry at Coordinates (26.80479° N, 81.02291° E) within the prohibited Gomti River Floodplain buffer;\nNOW THEREFORE, notice is hereby served upon all unauthorized occupants and developers to CEASE all construction forthwith and remove all materials within 48 HOURS of this notice. In default, summary demolition will be executed by the LDA Enforcement Squad at your sole risk, cost, and penal liability under law.",
    "demolition_notice_hi": "कार्यालय उपाध्यक्ष, लखनऊ विकास प्राधिकरण (LDA) — ध्वस्तीकरण एवं कारण बताओ आदेश\nउत्तर प्रदेश नगर योजना एवं विकास अधिनियम, 1973 की धारा 27(1) के अंतर्गत:\nसर्वसाधारण एवं अवैध कब्जाकर्ताओं को सूचित किया जाता है कि गोमती नदी संरक्षित हरित पट्टा/बाढ़ क्षेत्र (अक्षांश: 26.80479° N, देशांतर: 81.02291° E) में लगभग 201,800 वर्ग मीटर (79.76 बीघा) भूमि पर बिना किसी विधिक मानचित्र स्वीकृति के अवैध पक्का निर्माण व मिट्टी भराव पाया गया है।\nअतः आदेशित किया जाता है कि अगले 48 घंटे के भीतर समस्त अवैध निर्माण स्वयं हटा लें, अन्यथा एलडीए प्रवर्तन दल द्वारा पुलिस बल की उपस्थिति में ध्वस्तीकरण की कार्रवाई की जाएगी और सम्पूर्ण व्यय भू-राजस्व की भांति वसूला जाएगा।",
    "demolition_notice_awa": "कार्यालय लखनऊ विकास प्राधिकरण (LDA) — अवधी जनसूचना व बेदखली हुकुमनामा\n[स्थान: गोमती कछार बाढ़ पट्टा, निर्देशांक: 26.80479° N, 81.02291° E]\n\nगाँव-गिराँव के सब लोगन अउर कब्जा करे वालन का आगाह कीन जात है कि गोमती नदी के 79.76 बीघा संरक्षित हरित पट्टा पर जे भी पक्का घर या बाउंड्री बनावा गा है, ऊ सरासर गैर-कानूनी है। सबहि का 48 घंटा क मियाद दीन्ह जात है कि आपन समान अउर कब्जा खुदय हटा लेवें। नाही तौ एलडीए क बुलडोजर दल पुलिस के साथे आय के सब ढहाय देई अउर खर्चा-बरचा सब तोहरे लोगन से वसूला जाई।",
    "demolition_notice_bho": "कार्यालय लखनऊ विकास प्राधिकरण — बेदखली एवं ढहावे के सरकारी हुकुमनामा\n[क्षेत्र: गोमती नदी संरक्षित कछार, जीपीएस: 26.80479° N, 81.02291° E]\n\nसभै लोगन के सूचित कइल जा रहल बा कि गोमती नदी के बाढ़ क्षेत्र में बिना नक्शा पास करवले 79.76 बीघा जमीन पर अवैध पक्का पिलर अउर कब्जा कइल पावल गइल बा। आदेश दिहल जा रहल बा कि 48 घंटा के भीतर एह अवैध कब्जा के खुद से हटा लीं। न हटी त एलडीए के प्रवर्तन दल बलपूर्वक सब ढहा दी आ मुकदमा दर्ज करावल जाई।",
    "tactical_radio_script": "All units, urgent code red. Immediate tactical patrol dispatch to Gomti Floodplain Site LKO-ENC-20261228-700. Active illegal concrete plinth construction detected. Intercept work crews, secure perimeter, and standby for LDA squad.",
    "tactical_radio_script_hi": "सभी पेट्रोलिंग यूनिट्स ध्यान दें। गोमती रिवरबेड साइट LKO-ENC-20261228-700 पर तत्काल पहुंचे। अवैध कंक्रीट निर्माण कार्य पकड़ा गया है। कार्य तत्काल रुकवाएं और एलडीए दस्ते की प्रतीक्षा करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261228-700_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261228-700_Official_Demolition_Warrant.pdf"
  },
  {
    "site_id": "LKO-ENC-20261228-583",
    "zone": "Gomti River Protected Floodplain",
    "area_sqm": 192600.0,
    "area_bigha": 76.13,
    "coordinates": {
      "lat": 26.82443,
      "lon": 81.00226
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
    "satellite_chip": "monitoring_results/chips/LKO-ENC-20261228-583_satellite_chip.png",
    "sam2_comparison_image": "monitoring_results/chips/LKO-ENC-20261228-583_sam2_comparison.png",
    "dinov2_heatmap_image": "monitoring_results/chips/LKO-ENC-20261228-583_dinov2_heatmap.png",
    "visual_forensic_findings": "Multi-spectral Sentinel-2 visual analysis of Site LKO-ENC-20261228-583 reveals rapid unauthorized ground disturbance directly inside the Gomti River active floodplain buffer. Visible high-reflectance rectangular concrete plinth grids, mechanized sandbar leveling, and newly compacted boundary earthworks indicate organized permanent commercial/residential encroachment displacing riparian soil.",
    "environmental_threat": "Severe compromise of Gomti River natural flood retention zone. Encroachment of 30,000+ m² restricts high-discharge monsoon flow, directly elevating urban flash-flood vulnerability across central Lucknow and causing irreversible riparian habitat destruction.",
    "statutory_violation": "Direct violation of National Green Tribunal (NGT) Principal Bench Order in O.A. No. 6/2012 (Gomti River 250m Eco-Sensitive Zone), Section 27 of UP Urban Planning & Development Act 1973, and Water (Prevention & Control of Pollution) Act 1974.",
    "demolition_notice_en": "OFFICIAL DEMOLITION ORDER — UTTAR PRADESH URBAN PLANNING & DEVELOPMENT ACT 1973 (SECTION 27)\nWHEREAS unauthorized construction and permanent concrete plinths spanning 192,600 m² (~76.13 Bigha) have been detected via satellite telemetry at Coordinates (26.82443° N, 81.00226° E) within the prohibited Gomti River Floodplain buffer;\nNOW THEREFORE, notice is hereby served upon all unauthorized occupants and developers to CEASE all construction forthwith and remove all materials within 48 HOURS of this notice. In default, summary demolition will be executed by the LDA Enforcement Squad at your sole risk, cost, and penal liability under law.",
    "demolition_notice_hi": "कार्यालय उपाध्यक्ष, लखनऊ विकास प्राधिकरण (LDA) — ध्वस्तीकरण एवं कारण बताओ आदेश\nउत्तर प्रदेश नगर योजना एवं विकास अधिनियम, 1973 की धारा 27(1) के अंतर्गत:\nसर्वसाधारण एवं अवैध कब्जाकर्ताओं को सूचित किया जाता है कि गोमती नदी संरक्षित हरित पट्टा/बाढ़ क्षेत्र (अक्षांश: 26.82443° N, देशांतर: 81.00226° E) में लगभग 192,600 वर्ग मीटर (76.13 बीघा) भूमि पर बिना किसी विधिक मानचित्र स्वीकृति के अवैध पक्का निर्माण व मिट्टी भराव पाया गया है।\nअतः आदेशित किया जाता है कि अगले 48 घंटे के भीतर समस्त अवैध निर्माण स्वयं हटा लें, अन्यथा एलडीए प्रवर्तन दल द्वारा पुलिस बल की उपस्थिति में ध्वस्तीकरण की कार्रवाई की जाएगी और सम्पूर्ण व्यय भू-राजस्व की भांति वसूला जाएगा।",
    "demolition_notice_awa": "कार्यालय लखनऊ विकास प्राधिकरण (LDA) — अवधी जनसूचना व बेदखली हुकुमनामा\n[स्थान: गोमती कछार बाढ़ पट्टा, निर्देशांक: 26.82443° N, 81.00226° E]\n\nगाँव-गिराँव के सब लोगन अउर कब्जा करे वालन का आगाह कीन जात है कि गोमती नदी के 76.13 बीघा संरक्षित हरित पट्टा पर जे भी पक्का घर या बाउंड्री बनावा गा है, ऊ सरासर गैर-कानूनी है। सबहि का 48 घंटा क मियाद दीन्ह जात है कि आपन समान अउर कब्जा खुदय हटा लेवें। नाही तौ एलडीए क बुलडोजर दल पुलिस के साथे आय के सब ढहाय देई अउर खर्चा-बरचा सब तोहरे लोगन से वसूला जाई।",
    "demolition_notice_bho": "कार्यालय लखनऊ विकास प्राधिकरण — बेदखली एवं ढहावे के सरकारी हुकुमनामा\n[क्षेत्र: गोमती नदी संरक्षित कछार, जीपीएस: 26.82443° N, 81.00226° E]\n\nसभै लोगन के सूचित कइल जा रहल बा कि गोमती नदी के बाढ़ क्षेत्र में बिना नक्शा पास करवले 76.13 बीघा जमीन पर अवैध पक्का पिलर अउर कब्जा कइल पावल गइल बा। आदेश दिहल जा रहल बा कि 48 घंटा के भीतर एह अवैध कब्जा के खुद से हटा लीं। न हटी त एलडीए के प्रवर्तन दल बलपूर्वक सब ढहा दी आ मुकदमा दर्ज करावल जाई।",
    "tactical_radio_script": "All units, urgent code red. Immediate tactical patrol dispatch to Gomti Floodplain Site LKO-ENC-20261228-583. Active illegal concrete plinth construction detected. Intercept work crews, secure perimeter, and standby for LDA squad.",
    "tactical_radio_script_hi": "सभी पेट्रोलिंग यूनिट्स ध्यान दें। गोमती रिवरबेड साइट LKO-ENC-20261228-583 पर तत्काल पहुंचे। अवैध कंक्रीट निर्माण कार्य पकड़ा गया है। कार्य तत्काल रुकवाएं और एलडीए दस्ते की प्रतीक्षा करें।",
    "audio_file": "monitoring_results/audio/LKO-ENC-20261228-583_dispatch.wav",
    "pdf_warrant": "monitoring_results/warrants/LKO-ENC-20261228-583_Official_Demolition_Warrant.pdf"
  }
];
