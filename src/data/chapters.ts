export type Chapter = {
  id: string
  number: string
  title: string
  category: string
  image: string
  summary: string
  points: string[]
  techStack: string[]
}

const slidePath = '/assets/SJ Portfolio - photo'

export const chapters: Chapter[] = [
  {
    id: 'cover',
    number: '01',
    title: 'Portfolio Overview',
    category: 'BIM / MEP / Manufacturing Data Automation',
    image: `${slidePath}/슬라이드1.PNG`,
    summary:
      'BIM 모델링과 자동화 개발 경험을 기반으로 현장 데이터를 업무 가능한 결과물로 바꾸는 포트폴리오입니다.',
    points: ['BIM Modeling', 'Revit Automation', 'Field Problem Solving', 'Data-driven Workflow'],
    techStack: ['Revit', 'Navisworks', 'C#', 'Revit API'],
  },
  {
    id: 'about',
    number: '02',
    title: 'About Me',
    category: 'Profile',
    image: `${slidePath}/슬라이드2.PNG`,
    summary: 'BIM 모델링을 기반으로 반복 작업과 현장 검토 과정을 자동화하는 방향을 고민합니다.',
    points: [
      'BIM 모델링 경험 기반',
      'Revit / Navisworks / TwinMotion 활용',
      'C# / Visual Studio / Revit API 자동화',
      'Grasshopper 기반 파라메트릭 사고',
    ],
    techStack: ['Revit', 'Navisworks', 'C#', 'Revit API', 'Grasshopper'],
  },
  {
    id: 'positioning',
    number: '03',
    title: 'BIM + Automation Positioning',
    category: 'Positioning',
    image: `${slidePath}/슬라이드3.PNG`,
    summary: '단순 모델링을 넘어 반복 작업과 검토 과정을 줄이는 BIM Workflow를 설계합니다.',
    points: ['Architectural & Structural BIM', 'Navisworks Review', 'Clash Detection', 'Revit API / C# 기반 자동화'],
    techStack: ['BIM', 'Revit API', 'C#', 'Navisworks', 'Grasshopper'],
  },
  {
    id: 'sprinkler-analysis',
    number: '04',
    title: 'Sprinkler Blind Spot Analysis System',
    category: 'Fire Safety Analysis',
    image: `${slidePath}/슬라이드4.PNG`,
    summary:
      'Revit 모델의 스프링클러 배치와 공간 정보를 기반으로 살수 사각지대를 검토하는 자동 분석 시스템입니다.',
    points: ['장애요소 검토', '살수 범위 판정', '사각지대 시각화', '시공 전 리스크 확인'],
    techStack: ['Revit API', 'C#', 'BIM Data', 'Geometry Logic', 'MEP QA'],
  },
  {
    id: 'analysis-workflow',
    number: '05',
    title: 'Analysis Workflow',
    category: 'Workflow',
    image: `${slidePath}/슬라이드5.PNG`,
    summary:
      '기본 모델 확인부터 문제 스프링클러 판정, 살수 시각화, CSV 내보내기까지 이어지는 검토 흐름입니다.',
    points: ['Base Model 확인', 'Problem Sprinkler Check', 'Spray Visualization', 'Data Tree / CSV Export'],
    techStack: ['Revit API', 'CSV Export', 'Data Tree', 'Visualization'],
  },
  {
    id: 'semimep-toolkit',
    number: '06',
    title: 'SemiMEPToolkit',
    category: 'MEP BIM QA & Batch Creation Add-in',
    image: `${slidePath}/슬라이드6.PNG`,
    summary: '실무 검토와 반복 생성 업무를 하나의 Revit Add-in 워크플로우로 통합한 도구입니다.',
    points: ['Parameter QA', 'Clearance Review', 'Pipe / Duct Batch Create', 'Result Navigation / Export'],
    techStack: ['Revit API', 'C#', 'WPF', 'CSV', 'BIM Automation'],
  },
  {
    id: 'mep-review',
    number: '07',
    title: 'MEP Model Review Automation',
    category: 'Revit API + C# Add-in',
    image: `${slidePath}/슬라이드7.PNG`,
    summary:
      '수작업으로 확인하던 모델 품질검토 항목을 자동 추출하고 결과를 CSV로 기록하는 검토 자동화 기능입니다.',
    points: ['Element Selection', 'Parameter Check', 'Clearance Detection', 'Result Export'],
    techStack: ['Revit API', 'C#', 'Parameter Check', 'BoundingBox', 'CSV'],
  },
  {
    id: 'mep-scene',
    number: '08',
    title: 'MEP Utility Scene Demo',
    category: 'Data-driven MEP Scene',
    image: `${slidePath}/슬라이드8.PNG`,
    summary: 'CSV 좌표 데이터를 Revit 공간으로 변환해 Pipe, Duct, Layout 요소를 일괄 생성하는 데모입니다.',
    points: ['Layout Data', 'Pipe Data', 'Duct Data', '3D 공간 검토 / Result Log'],
    techStack: ['CSV', 'Revit API', 'Pipe', 'Duct', 'Batch Creation'],
  },
  {
    id: 'bom-quotation',
    number: '09',
    title: 'Excel BOM Quotation Automation',
    category: 'BOM Data Pipeline',
    image: `${slidePath}/슬라이드9.PNG`,
    summary: 'BOM 데이터와 표준 단가표를 매칭해 견적 초안을 자동 생성하는 Excel 기반 데이터 처리 시스템입니다.',
    points: ['BOM Import', 'Price Master Matching', 'Review Workflow', 'Quotation Excel Export'],
    techStack: ['Excel', 'Python', 'VBA', 'BOM', 'Data Matching', 'Quotation Logic'],
  },
  {
    id: 'quotation-workflow',
    number: '10',
    title: 'Review-based Quotation Workflow',
    category: 'Quotation Automation',
    image: `${slidePath}/슬라이드10.PNG`,
    summary:
      '자동 매칭 품목과 검토 필요 품목을 분리해, 사람이 확인해야 할 항목만 간편하게 검토하는 견적 워크플로우입니다.',
    points: ['Auto Matched Items', 'Review Required Items', 'Manual Price Input', '갑지 / 을지 Export'],
    techStack: ['Excel', 'BOM Matching', 'Review UI', 'Data Cleaning'],
  },
  {
    id: 'revit-addin',
    number: '11',
    title: 'Revit Add-in Development',
    category: 'BIM Modeling Automation Tool',
    image: `${slidePath}/슬라이드11.PNG`,
    summary: '단일 스크립트가 아니라 Revit 내부에서 실행되는 Add-in 구조로 모델링 자동화를 구현한 경험입니다.',
    points: ['Structural Modeling', 'Room Finish Automation', 'BIM Data Workflow', 'Parameter Table / Data Export'],
    techStack: ['Revit API', 'C#', 'Add-in', 'Parameter Mapping'],
  },
  {
    id: 'revit-result',
    number: '12',
    title: 'Revit Automation Result',
    category: 'Structural Generation / Room Finish / Data Export',
    image: `${slidePath}/슬라이드12.PNG`,
    summary: '반복 구조 모델링과 데이터 정리 작업 시간을 줄이는 Revit API 기반 자동화 결과입니다.',
    points: ['Structural Generation', 'Room Finish Automation', 'BIM Data Export', 'Manual Input → Auto Generation → Review / Export'],
    techStack: ['Revit API', 'C#', 'DataGridView', 'CSV', 'BIM Parameters'],
  },
  {
    id: 'grasshopper',
    number: '13',
    title: 'Grasshopper Logic',
    category: 'Parametric Control',
    image: `${slidePath}/슬라이드13.PNG`,
    summary: 'Rule-based Geometry와 Data-driven Workflow를 통해 반복 형상과 설계 로직을 자동화한 경험입니다.',
    points: ['Rule-based Geometry', 'Parametric Control', 'Data Tree', 'Repetitive Geometry Automation'],
    techStack: ['Grasshopper', 'Rhino', 'Parametric Logic', 'Data Tree'],
  },
  {
    id: 'architectural-structural',
    number: '14',
    title: 'Architectural & Structural BIM',
    category: 'BIM Modeling',
    image: `${slidePath}/슬라이드14.PNG`,
    summary: '건축 및 구조 BIM 모델링, 도면화, 분야 간 조율을 통해 모델 구성 원리와 검토 포인트를 이해했습니다.',
    points: ['BIM Modeling', 'Construction Drawing', 'Structural Coordination', 'Model QA'],
    techStack: ['Revit', 'BIM Modeling', 'Drawing', 'Coordination'],
  },
  {
    id: 'model-development',
    number: '15',
    title: 'BIM Model Development',
    category: 'Visualization / Quantity Data',
    image: `${slidePath}/슬라이드15.PNG`,
    summary: 'BIM 모델링, 시각화, 수량 데이터 산출 흐름을 이해하고 모델 데이터를 결과물로 연결했습니다.',
    points: ['BIM Modeling', 'Visualization', 'Quantity Data Output', 'Model Development'],
    techStack: ['Revit', 'TwinMotion', 'BIM Data', 'Quantity Output'],
  },
  {
    id: 'coordination',
    number: '16',
    title: 'Navisworks & Coordination',
    category: 'Clash Detection / Pre-construction Review',
    image: `${slidePath}/슬라이드16.PNG`,
    summary: '시공 전 간섭 요소를 확인하고 협업 이슈를 정리하는 조율 경험입니다.',
    points: ['Clash Analysis', 'Coordination', 'Issue Tracking', 'Pre-construction Review'],
    techStack: ['Navisworks', 'Clash Detection', 'Coordination', 'Issue Tracking'],
  },
  {
    id: 'future-direction',
    number: '17',
    title: 'Future Automation Direction',
    category: 'MEP Automation Roadmap',
    image: `${slidePath}/슬라이드17.PNG`,
    summary:
      '덕트·배관 간섭 검토, 장비 이격, 천장 공간 검증, MEP 규칙 검토를 자동화 방향으로 확장하고자 합니다.',
    points: ['Duct / Pipe Clash Review', 'Equipment Clearance Check', 'Ceiling Space Validation', 'MEP Rule Check'],
    techStack: ['Revit API', 'BIM QA', 'Rule Check', 'Facility Data'],
  },
  {
    id: 'expected-value',
    number: '18',
    title: 'Expected Value',
    category: 'Why BIM + Automation matters',
    image: `${slidePath}/슬라이드18.PNG`,
    summary:
      '반복 모델링과 검토 시간을 줄이고, 수작업 오류와 시공 전 리스크를 낮추는 BIM 자동화 인력으로 기여하고자 합니다.',
    points: ['Time Reduction', 'Error Reduction', 'Pre-construction Review', 'Workflow Automation'],
    techStack: ['BIM Automation', 'Data Workflow', 'QA', 'DX'],
  },
]
