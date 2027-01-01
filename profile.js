window.PROFILE = {
  "profile": {
    "name": "Dr. Israr Ahmad",
    "role": "Computer vision and remote sensing researcher",
    "availability": "Open to postdoctoral opportunities",
    "location": "Chongqing, China",
    "email": "Israr@buaa.edu.cn",
    "bio": "I studied electronics in Pakistan before moving to Beijing, where I trained models to outline brain tumors in MRI scans at Beihang University. During my PhD in Chongqing, I turned to aerial images of city traffic and led the release of UAV-OBB, an open dataset with 46,807 vehicle annotations.\n\nTesting a tracking system on an underwater robot taught me to consider power and computing limits from the start. I now study how autonomous systems can follow objects through gaps in visibility.",
    "focus": "I am interested in postdoctoral work on reliable perception and multi-UAV coordination. One question I want to explore is when a tracker should predict a vehicle’s path, wait for a clearer view or request observations from a second aircraft.",
    "citations": 224,
    "hindex": 5,
    "source": "Author-reported",
    "date": "2027-01-01",
    "cvMode": "Automatic",
    "cvUrl": "",
    "github": "https://github.com/israrAhmad2328",
    "researchgate": "https://www.researchgate.net/profile/Israr-Ahmad-30",
    "linkedin": "https://www.linkedin.com/in/israr-ahmad45",
    "blog": "https://aboutprogrammingtrends.blogspot.com/",
    "teaching": "At the University of Okara, I taught object detection and tracking by working through functions such as box overlap and non-maximum suppression on the whiteboard. In the lab, I helped graduate students turn research questions into experiments and interpret their results.",
    "jifYear": "2025",
    "showJif": true
  },
  "news": [
    {
      "date": "2026",
      "title": "Kuwait Journal of Science accepted PhyGuard, our study of tamper detection in smartphone motion sensors.",
      "url": "#publications"
    },
    {
      "date": "Aug 2026",
      "title": "IEEE JSTARS published our study of delivery scheduling for drone fleets in Tokyo and Shenzhen.",
      "url": "https://doi.org/10.1109/JSTARS.2026.3720481"
    },
    {
      "date": "Jun 2026",
      "title": "Our UAV-OBB dataset paper appeared in Data in Brief. The images and annotations are available on Mendeley Data.",
      "url": "https://doi.org/10.17632/6snrjwcpkh.4"
    }
  ],
  "projects": [
    {
      "category": "Embedded vision",
      "title": "Taking a tracking system into the water",
      "context": "On an underwater robot, the camera, processor and motors share one battery.",
      "action": "At Chongqing Tao Long, I connected a Raspberry Pi to the camera and controller and tested the tracking software on the assembled robot.",
      "result": "We monitored the live camera feed and system status during a water trial.",
      "learning": "I learned to check power, cooling and communication alongside tracking accuracy.",
      "label": "View field trials",
      "url": "#engineering",
      "extra": "",
      "second": "",
      "image": "assets/taolong-edge-compute.webp",
      "alt": "Raspberry Pi, camera, controller and battery on the development bench",
      "video": "taolong-field-trial",
      "layout": "Engineering gallery"
    },
    {
      "category": "Aerial tracking",
      "title": "Following vehicles through occlusion",
      "context": "Two cars disappear under trees. When they emerge, a tracker can find both and still assign each car the wrong identity.",
      "action": "I combined visual observations with rules for linking vehicle tracks across gaps in a hybrid neuro-symbolic tracker (HNST).",
      "result": "The demonstration compares HNST, DETR with IoU and OC-SORT on the same stretch of road.",
      "learning": "Following each car through its first frame back in view helps isolate errors in identity recovery.",
      "label": "Tracking paper",
      "url": "https://doi.org/10.1049/sfw2/6852319",
      "extra": "Related manuscript",
      "second": "#manuscripts",
      "image": "assets/hnst-comparison-poster.webp",
      "alt": "Four views of the same road comparing the original video with three tracking methods",
      "video": "hnst-comparison",
      "layout": "Standard"
    },
    {
      "category": "Trustworthy AI",
      "title": "Adaptive ensemble attacks on large multimodal models",
      "context": "An image that misleads one visual encoder can leave another unaffected.",
      "action": "My coauthors and I studied how caption selection and the relative weight of two encoders affect a model’s answers.",
      "result": "In our COCO 2014 experiment, accuracy fell from 75.42% to 0% under the tested conditions.",
      "learning": "The experiment showed why a robustness test needs to account for both the image encoder and the language prompt.",
      "label": "Read paper",
      "url": "https://doi.org/10.1007/s00371-026-04480-4",
      "extra": "Original figure",
      "second": "https://link.springer.com/article/10.1007/s00371-026-04480-4/figures/1",
      "image": "https://media.springernature.com/lw685/springer-static/image/art%3A10.1007%2Fs00371-026-04480-4/MediaObjects/371_2026_4480_Fig1_HTML.png",
      "alt": "Figure 1 from Pandey, Mi, Ahmad and colleagues showing how a model misinterprets a road scene.",
      "video": "",
      "layout": "Multimodal study"
    },
    {
      "category": "Open dataset",
      "title": "UAV-OBB: measuring vehicle orientation",
      "context": "A rectangular box aligned with the image axes can include much of the road around a turning vehicle.",
      "action": "I led the curation of aerial images from Chongqing and Wuhan and worked with coauthors to mark vehicles with rotated boxes.",
      "result": "We released 1,617 RGB images with 46,807 oriented annotations across six vehicle classes.",
      "learning": "Preserving orientation gives researchers a way to test where a vehicle points as well as where it is.",
      "label": "Open dataset",
      "url": "https://doi.org/10.17632/6snrjwcpkh.4",
      "extra": "Read paper",
      "second": "https://doi.org/10.1016/j.dib.2026.112710",
      "image": "assets/orientation.svg",
      "alt": "Illustration comparing an axis-aligned vehicle box with an oriented box",
      "video": "",
      "layout": "Standard"
    },
    {
      "category": "Multi-UAV coordination",
      "title": "Scheduling deliveries in shared airspace",
      "context": "Two drones can have short routes and still compete for the same landing space.",
      "action": "I used OpenStreetMap features to classify landing zones and developed a scheduler that adjusts task priorities using local conditions.",
      "result": "We tested 24 configurations in Tokyo and Shenzhen. In a ten-task benchmark with three drones, adaptive weighting closed 4.3% to 5.2% of the gap between the strongest hand-tuned heuristic and the optimum.",
      "learning": "A strong scheduling baseline helped isolate the contribution of adaptive priorities from the gains of flying several drones in parallel.",
      "label": "Read paper",
      "url": "https://doi.org/10.1109/JSTARS.2026.3720481",
      "extra": "",
      "second": "",
      "image": "assets/flight.svg",
      "alt": "Conceptual flight paths from one depot to three landing zones",
      "video": "",
      "layout": "Standard"
    },
    {
      "category": "Remote sensing",
      "title": "Finding the boundaries of urban change",
      "context": "Images taken at different times can make a building edge look like a change in land use.",
      "action": "I paired a convolutional network for local detail with a transformer for wider context and added a decoder that focuses on boundaries.",
      "result": "Our study reported a mean intersection over union of 92.28% and an F1 score of 92.50% on LEVIR-CD.",
      "learning": "Inspecting errors along building edges helps distinguish a missed change from an imprecise outline.",
      "label": "Read paper",
      "url": "https://doi.org/10.1038/s41598-025-16148-5",
      "extra": "View figure",
      "second": "https://www.nature.com/articles/s41598-025-16148-5/figures/8",
      "image": "https://media.springernature.com/lw1200/springer-static/image/art%3A10.1038%2Fs41598-025-16148-5/MediaObjects/41598_2025_16148_Fig8_HTML.png",
      "alt": "Urban change segmentation comparisons from Ahmad and colleagues, Scientific Reports, Figure 8.",
      "video": "",
      "layout": "Change detection"
    },
    {
      "category": "Applied computer vision",
      "title": "Tracking nearly identical tiles",
      "context": "A group of tiles can rotate, overlap and separate while looking almost identical to an overhead camera.",
      "action": "I calibrated the camera and combined oriented detection, tile classification and persistent identifiers.",
      "result": "The live display labels each tile with its class and track ID as the arrangement changes.",
      "learning": "Displaying both labels makes it easier to see whether a mistake came from classification or from linking two frames.",
      "label": "Test rig",
      "url": "assets/mahjong-test-rig.webp",
      "extra": "Second example",
      "second": "assets/mahjong-tracking-scattered.webp",
      "image": "assets/mahjong-tracking-overview.webp",
      "alt": "Overhead view of tiles with rotated boxes, class labels and track IDs",
      "video": "mahjong-tracking",
      "layout": "Standard"
    }
  ],
  "works": [
    {
      "title": "PhyGuard: Physics-Guided IMU Fusion and Cross-Session Adversarial Tamper Detection for Smartphone IoT Sensing",
      "authors": "Israr Ahmad, Altaf Hussain, Mona J., et al.",
      "venue": "Kuwait Journal of Science",
      "year": "2026",
      "info": "",
      "doi": "",
      "status": "Accepted",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 2.6,
      "jifYear": "2025",
      "jifLink": "https://www.sciencedirect.com/journal/kuwait-journal-of-science"
    },
    {
      "title": "Long-Horizon Aerial Multi-Object Tracking Across Occlusion Gaps Without Appearance Re-Identification",
      "authors": "Israr Ahmad, Altaf Hussain, Farhan A. H., Mona J., et al.",
      "venue": "IET Software",
      "year": "2026",
      "info": "",
      "doi": "10.1049/sfw2/6852319",
      "status": "In production",
      "first": true,
      "url": "",
      "ccf": "B",
      "ccfLink": "https://www.ccf.org.cn/Academic_Evaluation/TCSE_SS_PDL/",
      "jif": 1.4,
      "jifYear": "2025",
      "jifLink": "https://ietresearch.onlinelibrary.wiley.com/journal/17518814"
    },
    {
      "title": "LLM-Augmented Spatiotemporal Occupancy-Aware Multi-UAV Scheduling Using OSM-Derived Geospatial Data for Smart-City Last-Mile Delivery",
      "authors": "Israr Ahmad, Shang Fengjun, Altaf Hussain, et al.",
      "venue": "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing",
      "year": "2026",
      "info": "19, 28295-28309",
      "doi": "10.1109/JSTARS.2026.3720481",
      "status": "Published",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 6.3,
      "jifYear": "2025",
      "jifLink": "https://ieeexplore.ieee.org/xpl/issues?punumber=4609443"
    },
    {
      "title": "Adaptive Ensemble Attack: Breaking Large Multimodal Models via Dynamic Caption Selection and Weighted Gradients",
      "authors": "Sudhir Kumar Pandey, Jian-Xun Mi, Israr Ahmad, et al.",
      "venue": "The Visual Computer",
      "year": "2026",
      "info": "42, 304",
      "doi": "10.1007/s00371-026-04480-4",
      "status": "Published",
      "first": false,
      "url": "",
      "ccf": "C",
      "ccfLink": "https://www.ccf.org.cn/Academic_Evaluation/CGAndMT/",
      "jif": 3.4,
      "jifYear": "2025",
      "jifLink": "https://link.springer.com/journal/371"
    },
    {
      "title": "UAV-OBB: An Aerial Urban Vehicle Dataset with Oriented Bounding Boxes for Remote Sensing Object Detection in Smart Cities",
      "authors": "Israr Ahmad, Shang Fengjun, Kiran Bibi, and Muhammad Salman Pathan",
      "venue": "Data in Brief",
      "year": "2026",
      "info": "66, 112710",
      "doi": "10.1016/j.dib.2026.112710",
      "status": "Published",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 1.9,
      "jifYear": "2025",
      "jifLink": "https://www.sciencedirect.com/journal/data-in-brief"
    },
    {
      "title": "Enhanced YOLOv8 Model for Accurate and Real-Time Remote Sensing Target Detection",
      "authors": "Israr Ahmad, Fengjun Shang, Muhammad Faheem",
      "venue": "Computer Standards & Interfaces",
      "year": "2026",
      "info": "96, 104093",
      "doi": "10.1016/j.csi.2025.104093",
      "status": "Published",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 4.6,
      "jifYear": "2025",
      "jifLink": "https://www.sciencedirect.com/journal/computer-standards-and-interfaces"
    },
    {
      "title": "Dual-Stream Hybrid Architecture with Adaptive Multi-Scale Boundary-Aware Mechanisms for Robust Urban Change Detection in Smart Cities",
      "authors": "Israr Ahmad, Fengjun Shang, Muhammad Salman Pathan, Ahsan Wajahat, Yun-Su Kim",
      "venue": "Scientific Reports",
      "year": "2025",
      "info": "15, 30729",
      "doi": "10.1038/s41598-025-16148-5",
      "status": "Published",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 4.9,
      "jifYear": "2025",
      "jifLink": "https://www.nature.com/srep/about/aims"
    },
    {
      "title": "Enhancing Circuit Protection: Leveraging Linear Programming to Optimize Primitive Logic Locking",
      "authors": "R. Faisal, X. Cui, and Israr Ahmad",
      "venue": "Proceedings of the International Conference on Cybersecurity Studies (ICCS)",
      "year": "2025",
      "info": "",
      "doi": "",
      "status": "Published",
      "first": false,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "Interpretable Deep Learning for Diabetic Retinopathy Grading Using Regression Activation Maps",
      "authors": "Muhammad Imran Khalid, Israr Ahmad, Sohaibe Saleem, Altaf Hussain, Syed Akif Hussain, Atif Ali Waghan, Muzamil Khan",
      "venue": "ICCK Journal of Image Analysis and Processing",
      "year": "2025",
      "info": "1(4), 196-209",
      "doi": "10.62762/JIAP.2025.346328",
      "status": "Published",
      "first": false,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": "https://www.icck.org/jiap"
    },
    {
      "title": "Autism Spectrum Disorder Detection Using Facial Images: A Performance Comparison of Pretrained Convolutional Neural Networks",
      "authors": "Israr Ahmad, Javed Rashid, Muhammad Faheem, Arslan Akram, Nafees Ahmad Khan, Riaz Ul Amin",
      "venue": "Healthcare Technology Letters",
      "year": "2024",
      "info": "11(4), 227-239",
      "doi": "10.1049/htl2.12073",
      "status": "Published",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 2.4,
      "jifYear": "2025",
      "jifLink": "https://ietresearch.onlinelibrary.wiley.com/journal/20533713"
    },
    {
      "title": "Deep Learning Method to Detect the Road Cracks and Potholes for Smart Cities",
      "authors": "Hong-Hu Chu, Muhammad Rizwan Saeed, Javed Rashid, Muhammad Tahir Mehmood, Israr Ahmad, Rao Sohail Iqbal, Ghulam Ali",
      "venue": "Computers, Materials & Continua",
      "year": "2023",
      "info": "75(1), 1863-1881",
      "doi": "10.32604/cmc.2023.035287",
      "status": "Published",
      "first": false,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 2.4,
      "jifYear": "2025",
      "jifLink": "https://www.techscience.com/journal/cmc"
    },
    {
      "title": "Racial Identity-Aware Facial Expression Recognition Using Deep Convolutional Neural Networks",
      "authors": "Muhammad Sohail, Ghulam Ali, Javed Rashid, Israr Ahmad, Sultan H. Almotiri, Mohammed A. AlGhamdi, Arfan A. Nagra, Khalid Masood",
      "venue": "Applied Sciences",
      "year": "2022",
      "info": "12(1), 88",
      "doi": "10.3390/app12010088",
      "status": "Published",
      "first": false,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": 2.9,
      "jifYear": "2025",
      "jifLink": "https://www.mdpi.com/journal/applsci/imprint"
    },
    {
      "title": "QuantizedGeo-UAV: Near-Optimal Vector Quantization for Real-Time Remote Sensing-Driven Multi-UAV Coordination in Smart Cities with Bandwidth-Constrained Communications",
      "authors": "Israr Ahmad, Shuaiyong Li, Altaf Hussain, et al.",
      "venue": "IEEE Transactions on Intelligent Transportation Systems",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Second revision",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "A Physics-Constrained Neuromorphic Graph Network Framework for Event-Driven Remote Sensing Object Detection in Smart City Digital Twins",
      "authors": "Israr Ahmad, Shang Fengjun, Tariq H., et al.",
      "venue": "ACM Transactions on Autonomous and Adaptive Systems",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Revised",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "Protocol-Informed Absolute-Zero Self-Play for Adaptive-Reliable Underwater Acoustic Modem Control",
      "authors": "Israr Ahmad, Altaf Hussain, Shuaiyong Li, et al.",
      "venue": "Kuwait Journal of Science",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Revised",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "E-CFAR: Unifying Distribution-Free False-Alarm Control and Evidential Jamming Rejection for Reliable Maritime Radar Detection",
      "authors": "Israr Ahmad, Altaf Hussain, Zahid U., et al.",
      "venue": "International Journal of Communication Systems",
      "year": "",
      "info": "",
      "doi": "",
      "status": "In revision",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "Reliability-Aware Semantic Multimodal Integrated Sensing and Communication for Low-Altitude Smart-City IoT Networks",
      "authors": "Israr Ahmad, Altaf Hussain, Shuaiyong Li, et al.",
      "venue": "IEEE Internet of Things Journal",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Under review",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "Neural Evidential Reconstruction of Urban Attributes via Parabolic-PDE-Governed Mobile-UAV Sensing",
      "authors": "Israr Ahmad, Altaf Hussain, Shuaiyong Li, et al.",
      "venue": "Neurocomputing",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Under review",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "Persistent Vehicle Tracking for Sustainable Urban Transport: A Neuro-Symbolic Framework for Occlusion-Resilient Aerial Surveillance in Smart Cities",
      "authors": "Israr Ahmad, Shang Fengjun, and Muhammad Salman Pathan",
      "venue": "Transportation Research Interdisciplinary Perspectives",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Under review",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "When Does EV Charging Lose Its Peak-Shaving Flexibility?",
      "authors": "Israr Ahmad, Muhammad A., Altaf Hussain, Shuaiyong Li, et al.",
      "venue": "Green Energy and Intelligent Transportation",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Under review",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "Smart City Traffic Congestion Prediction via Hybrid Satellite Object Detection and Arduino-Class Air Quality Sensing: A New Paradigm for Low-Cost Urban Mobility Management",
      "authors": "Israr Ahmad, Shang Fengjun, Kiran Bibi, et al.",
      "venue": "Theoretical and Applied Climatology",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Decision pending",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    },
    {
      "title": "AdvQFuse: Precision-Path Reliability for Risk-Controlled Vision-Language Inference Under Adversarial Perturbations and Distribution Shifts",
      "authors": "Israr Ahmad",
      "venue": "",
      "year": "",
      "info": "",
      "doi": "",
      "status": "Ready for submission",
      "first": true,
      "url": "",
      "ccf": "",
      "ccfLink": "",
      "jif": "",
      "jifYear": "",
      "jifLink": ""
    }
  ],
  "education": [
    {
      "date": "2021 to 2026",
      "title": "PhD in Computer Science and Technology",
      "place": "Chongqing University of Posts and Telecommunications, Chongqing, China",
      "detail": "Remote Sensing Object Detection Algorithms Based on Hybrid Models for Smart Cities. Advised by Prof. Shang Fengjun. GPA 3.60/4.00."
    },
    {
      "date": "2018 to 2021",
      "title": "MEng in Pattern Recognition and Intelligent Systems",
      "place": "Beihang University, Beijing, China",
      "detail": "Hybrid Deep Learning Model for Brain Tumor Segmentation Using MRI Images. Advised by Prof. Qin Shiyin. GPA 3.31/4.00."
    },
    {
      "date": "2013 to 2017",
      "title": "BS in Information Technology",
      "place": "University of Education, Lahore, Okara Campus, Pakistan",
      "detail": "Disease Detection and Recognition of Three Vegetables Based on Transfer Learning with Image Data. Advised by Dr. Khurshid Asghar. GPA 3.37/4.00."
    },
    {
      "date": "2007 to 2011",
      "title": "Diploma of Associate Engineering in Electronics Technology",
      "place": "Quaid-e-Azam Polytechnic Institute, Sahiwal, Pakistan",
      "detail": ""
    }
  ],
  "experience": [
    {
      "date": "2021 to 2026",
      "title": "Doctoral researcher",
      "place": "Key Laboratory of Network and Communication, CQUPT, China",
      "detail": "Developed methods for aerial detection, tracking and drone scheduling. Led the UAV-OBB dataset release and collaborated with research teams in China and Pakistan."
    },
    {
      "date": "Nov 2025 to Jul 2026",
      "title": "Embedded AI and intelligent algorithms intern",
      "place": "Chongqing Tao Long Network Technology Co., Ltd., China",
      "detail": "Optimized detection and tracking for embedded hardware. Integrated camera calibration, controller communication and sensor testing for underwater field trials."
    },
    {
      "date": "Jul 2021 to Jun 2023",
      "title": "Research assistant and visiting lecturer",
      "place": "Machine Learning Code Lab, University of Okara, Pakistan",
      "detail": "Taught AI, machine learning and programming. Supervised three completed MS theses and conducted research on urban infrastructure and medical imaging."
    },
    {
      "date": "Mar 2020 to Mar 2021",
      "title": "Software developer",
      "place": "SoftnoTech Web & IT Solutions, Pakistan",
      "detail": "Led development of a Java application for institutional records and built web and desktop interfaces."
    },
    {
      "date": "Sep 2019 to Jan 2020",
      "title": "Programming intern",
      "place": "Engeeker Programming Academy, Beijing, China",
      "detail": "Implemented machine learning modules in Python and debugged Java Swing applications."
    }
  ],
  "talks": [
    {
      "date": "Sep 2025",
      "title": "Hybrid Zero-Shot Object Detection for Post-Disaster Remote Sensing",
      "place": "Poster, 5th International Forum on Big Data for Sustainable Development Goals, CBAS, Chinese Academy of Sciences, Beijing",
      "detail": "I presented a method that combines RGB imagery and surface height data with CLIP embeddings, symbolic reasoning and active learning."
    },
    {
      "date": "Sep 2025",
      "title": "Attention Mechanisms in Remote Sensing: A Technical Review",
      "place": "Talk, UCAS Young Scholars Symposium, University of Chinese Academy of Sciences",
      "detail": ""
    },
    {
      "date": "Sep 2023",
      "title": "Remote Sensing for the Sustainable Society",
      "place": "Poster, 3rd International Forum on Big Data for Sustainable Development Goals, CBAS, Chinese Academy of Sciences, Beijing",
      "detail": "I presented work on automated monitoring of infrastructure and land use for UN Sustainable Development Goal 11."
    }
  ],
  "awards": [
    {
      "date": "2021 to 2026",
      "title": "Doctoral Research Fellowship, Chongqing University of Posts and Telecommunications"
    },
    {
      "date": "2023",
      "title": "Hunan Provincial Science and Technology Innovation Leader Project Grant, smart city infrastructure research"
    },
    {
      "date": "2021",
      "title": "China Scholarship Council doctoral fellowship at Central South University (declined to attend CQUPT)"
    },
    {
      "date": "2018 to 2021",
      "title": "China Scholarship Council master’s fellowship, Beihang University"
    },
    {
      "date": "2017",
      "title": "Merit fee waiver, University of Education, Lahore. Ranked first among 240 students."
    },
    {
      "date": "",
      "title": "Prime Minister’s National Laptop Scheme merit award, Government of Pakistan"
    }
  ],
  "other": [
    {
      "title": "Teaching and supervision",
      "detail": "At the University of Okara, I taught undergraduate AI, machine learning and programming and supervised three MS theses. At CQUPT, I assisted Dr. Li Jiangfan with object-oriented programming in Java."
    },
    {
      "title": "Peer review",
      "detail": "Scientific Reports, IEEE journals and transactions, IET Computer Vision, IET Image Processing and the ICECCME conference."
    },
    {
      "title": "Community",
      "detail": "I participated in the World Youth Development Forum on digital development in Chongqing in 2024 and helped organize a university IT exhibition in Pakistan."
    },
    {
      "title": "Methods",
      "detail": "Multi-object tracking, oriented detection, change detection, sensor fusion, uncertainty estimation, adversarial robustness, quantization and model compression."
    },
    {
      "title": "Tools",
      "detail": "Python, Java, MATLAB, PyTorch, TensorFlow, Keras, Transformers, CUDA, OpenCV, scikit-learn, SciPy, NumPy, pandas, Matplotlib, Git, LaTeX, Inkscape and Blender."
    },
    {
      "title": "Languages",
      "detail": "English (fluent), Urdu and Hindi (native or fluent), Chinese (proficient)."
    }
  ]
};
