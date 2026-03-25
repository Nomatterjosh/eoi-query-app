// EOI Data Types
export interface EOIRecord {
  id: string;
  occupationName: string;
  anzscoCode: string;
  visaSubclass: '189' | '190' | '491';
  pointsRequired: number;
  invitationsIssued: number;
  invitationDate: string;
  month: string;
}

export interface OccupationSearchResult {
  occupationName: string;
  anzscoCode: string;
  category: string;
}

// 常见职业的模拟EOI数据
export const mockEOIData: EOIRecord[] = [
  // 189签证数据
  { id: '1', occupationName: 'Accountant (General)', anzscoCode: '221111', visaSubclass: '189', pointsRequired: 85, invitationsIssued: 150, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '2', occupationName: 'Accountant (General)', anzscoCode: '221111', visaSubclass: '189', pointsRequired: 90, invitationsIssued: 80, invitationDate: '2025-10-09', month: 'October 2025' },
  { id: '3', occupationName: 'Software Engineer', anzscoCode: '261313', visaSubclass: '189', pointsRequired: 75, invitationsIssued: 500, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '4', occupationName: 'Software Engineer', anzscoCode: '261313', visaSubclass: '189', pointsRequired: 80, invitationsIssued: 350, invitationDate: '2025-10-09', month: 'October 2025' },
  { id: '5', occupationName: 'Developer Programmer', anzscoCode: '261312', visaSubclass: '189', pointsRequired: 75, invitationsIssued: 400, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '6', occupationName: 'ICT Business Analyst', anzscoCode: '261111', visaSubclass: '189', pointsRequired: 75, invitationsIssued: 200, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '7', occupationName: 'Nurse', anzscoCode: '254499', visaSubclass: '189', pointsRequired: 65, invitationsIssued: 800, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '8', occupationName: 'Registered Nurse (Aged Care)', anzscoCode: '254412', visaSubclass: '189', pointsRequired: 65, invitationsIssued: 600, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '9', occupationName: 'Civil Engineer', anzscoCode: '233211', visaSubclass: '189', pointsRequired: 75, invitationsIssued: 150, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '10', occupationName: 'Electrical Engineer', anzscoCode: '233311', visaSubclass: '189', pointsRequired: 75, invitationsIssued: 120, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '11', occupationName: 'Chef', anzscoCode: '351311', visaSubclass: '189', pointsRequired: 75, invitationsIssued: 50, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '12', occupationName: 'Cook', anzscoCode: '351411', visaSubclass: '189', pointsRequired: 70, invitationsIssued: 30, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '13', occupationName: 'University Lecturer', anzscoCode: '242111', visaSubclass: '189', pointsRequired: 80, invitationsIssued: 50, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '14', occupationName: 'Secondary School Teacher', anzscoCode: '241411', visaSubclass: '189', pointsRequired: 70, invitationsIssued: 100, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '15', occupationName: 'Primary School Teacher', anzscoCode: '241213', visaSubclass: '189', pointsRequired: 70, invitationsIssued: 80, invitationDate: '2025-11-13', month: 'November 2025' },
  // 190签证数据
  { id: '16', occupationName: 'Accountant (General)', anzscoCode: '221111', visaSubclass: '190', pointsRequired: 80, invitationsIssued: 100, invitationDate: '2025-11-15', month: 'November 2025' },
  { id: '17', occupationName: 'Software Engineer', anzscoCode: '261313', visaSubclass: '190', pointsRequired: 70, invitationsIssued: 200, invitationDate: '2025-11-15', month: 'November 2025' },
  { id: '18', occupationName: 'Nurse', anzscoCode: '254499', visaSubclass: '190', pointsRequired: 60, invitationsIssued: 500, invitationDate: '2025-11-15', month: 'November 2025' },
  { id: '19', occupationName: 'Civil Engineer', anzscoCode: '233211', visaSubclass: '190', pointsRequired: 70, invitationsIssued: 100, invitationDate: '2025-11-15', month: 'November 2025' },
  // 491签证数据
  { id: '20', occupationName: 'Accountant (General)', anzscoCode: '221111', visaSubclass: '491', pointsRequired: 65, invitationsIssued: 150, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '21', occupationName: 'Software Engineer', anzscoCode: '261313', visaSubclass: '491', pointsRequired: 60, invitationsIssued: 300, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '22', occupationName: 'Nurse', anzscoCode: '254499', visaSubclass: '491', pointsRequired: 50, invitationsIssued: 600, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '23', occupationName: 'Chef', anzscoCode: '351311', visaSubclass: '491', pointsRequired: 60, invitationsIssued: 80, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '24', occupationName: 'Developer Programmer', anzscoCode: '261312', visaSubclass: '491', pointsRequired: 60, invitationsIssued: 250, invitationDate: '2025-11-13', month: 'November 2025' },
  { id: '25', occupationName: 'ICT Business Analyst', anzscoCode: '261111', visaSubclass: '491', pointsRequired: 60, invitationsIssued: 150, invitationDate: '2025-11-13', month: 'November 2025' },
];

// 职业列表（用于搜索自动补全）
export const occupations: OccupationSearchResult[] = [
  { occupationName: 'Accountant (General)', anzscoCode: '221111', category: 'Accounting' },
  { occupationName: 'Management Accountant', anzscoCode: '221112', category: 'Accounting' },
  { occupationName: 'Taxation Accountant', anzscoCode: '221113', category: 'Accounting' },
  { occupationName: 'Software Engineer', anzscoCode: '261313', category: 'IT' },
  { occupationName: 'Developer Programmer', anzscoCode: '261312', category: 'IT' },
  { occupationName: 'ICT Business Analyst', anzscoCode: '261111', category: 'IT' },
  { occupationName: 'Systems Analyst', anzscoCode: '261112', category: 'IT' },
  { occupationName: 'Nurse', anzscoCode: '254499', category: 'Healthcare' },
  { occupationName: 'Registered Nurse (Aged Care)', anzscoCode: '254412', category: 'Healthcare' },
  { occupationName: 'Registered Nurse (Critical Care)', anzscoCode: '254415', category: 'Healthcare' },
  { occupationName: 'Civil Engineer', anzscoCode: '233211', category: 'Engineering' },
  { occupationName: 'Electrical Engineer', anzscoCode: '233311', category: 'Engineering' },
  { occupationName: 'Mechanical Engineer', anzscoCode: '233512', category: 'Engineering' },
  { occupationName: 'Chef', anzscoCode: '351311', category: 'Food' },
  { occupationName: 'Cook', anzscoCode: '351411', category: 'Food' },
  { occupationName: 'University Lecturer', anzscoCode: '242111', category: 'Education' },
  { occupationName: 'Secondary School Teacher', anzscoCode: '241411', category: 'Education' },
  { occupationName: 'Primary School Teacher', anzscoCode: '241213', category: 'Education' },
  { occupationName: 'Architect', anzscoCode: '232111', category: 'Design' },
  { occupationName: 'Surveyor', anzscoCode: '232212', category: 'Design' },
  { occupationName: 'Quantity Surveyor', anzscoCode: '233213', category: 'Construction' },
  { occupationName: 'Construction Project Manager', anzscoCode: '133111', category: 'Construction' },
  { occupationName: 'Pharmacist', anzscoCode: '251511', category: 'Healthcare' },
  { occupationName: 'Medical Laboratory Scientist', anzscoCode: '234611', category: 'Healthcare' },
  { occupationName: 'Physiotherapist', anzscoCode: '252511', category: 'Healthcare' },
  { occupationName: 'Occupational Therapist', anzscoCode: '252411', category: 'Healthcare' },
  { occupationName: 'Social Worker', anzscoCode: '272511', category: 'Social' },
  { occupationName: 'Psychologist', anzscoCode: '272399', category: 'Healthcare' },
  { occupationName: 'Marketing Specialist', anzscoCode: '225113', category: 'Marketing' },
  { occupationName: 'Graphics Designer', anzscoCode: '232411', category: 'Design' },
  { occupationName: 'Web Developer', anzscoCode: '261212', category: 'IT' },
];

// 搜索EOI数据
export const searchEOIData = async (
  occupation: string,
  visaSubclass?: string
): Promise<EOIRecord[]> => {
  // 模拟API延迟
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const searchTerm = occupation.toLowerCase();
  
  return mockEOIData.filter(record => {
    const matchesOccupation = 
      record.occupationName.toLowerCase().includes(searchTerm) ||
      record.anzscoCode.includes(searchTerm);
    
    const matchesVisa = !visaSubclass || record.visaSubclass === visaSubclass;
    
    return matchesOccupation && matchesVisa;
  });
};

// 获取所有可用的职业列表
export const getOccupations = async (): Promise<OccupationSearchResult[]> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return occupations;
};
