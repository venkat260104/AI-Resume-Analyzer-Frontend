// Mock API to simulate MongoDB interactions

export const submitApplicationToMongoDB = async (applicationData) => {
  return new Promise((resolve, reject) => {
    console.log('Connecting to MongoDB...');
    console.log('Saving application to Candidates collection:', applicationData);
    
    // Simulate network delay
    setTimeout(() => {
      // Simulate successful save
      resolve({
        success: true,
        message: 'Application saved successfully',
        data: {
          ...applicationData,
          id: Math.random().toString(36).substr(2, 9),
          status: 'pending',
          createdAt: new Date().toISOString()
        }
      });
    }, 1500);
  });
};
