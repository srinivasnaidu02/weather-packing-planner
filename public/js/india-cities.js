/**
 * Comprehensive list of Indian Cities with Coordinates
 * Includes all major cities and state capitals
 * Format: { name, state, lat, lon, region }
 */

const INDIAN_CITIES = [
    // ANDHRA PRADESH
    { name: 'Hyderabad', state: 'Andhra Pradesh', lat: 17.3850, lon: 78.4867, region: 'South' },
    { name: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.6869, lon: 83.2185, region: 'South' },
    { name: 'Vijayawada', state: 'Andhra Pradesh', lat: 16.5062, lon: 80.6480, region: 'South' },
    { name: 'Tirupati', state: 'Andhra Pradesh', lat: 13.1939, lon: 79.8244, region: 'South' },
    { name: 'Nellore', state: 'Andhra Pradesh', lat: 14.4426, lon: 79.9864, region: 'South' },
    { name: 'Kakinada', state: 'Andhra Pradesh', lat: 16.9891, lon: 82.2475, region: 'South' },
    { name: 'Rajahmundry', state: 'Andhra Pradesh', lat: 17.0689, lon: 81.7849, region: 'South' },
    { name: 'Vizianagaram', state: 'Andhra Pradesh', lat: 18.1204, lon: 83.4278, region: 'South' },
    { name: 'Guntur', state: 'Andhra Pradesh', lat: 16.3067, lon: 80.4365, region: 'South' },
    { name: 'Kurnool', state: 'Andhra Pradesh', lat: 15.8281, lon: 78.8353, region: 'South' },

    // ARUNACHAL PRADESH
    { name: 'Itanagar', state: 'Arunachal Pradesh', lat: 28.2180, lon: 93.6053, region: 'North-East' },
    { name: 'Naharlagun', state: 'Arunachal Pradesh', lat: 28.1092, lon: 93.7174, region: 'North-East' },
    { name: 'Pasighat', state: 'Arunachal Pradesh', lat: 28.0667, lon: 93.8167, region: 'North-East' },
    { name: 'Tezu', state: 'Arunachal Pradesh', lat: 28.8474, lon: 96.2506, region: 'North-East' },

    // ASSAM
    { name: 'Guwahati', state: 'Assam', lat: 26.1445, lon: 91.7362, region: 'North-East' },
    { name: 'Silchar', state: 'Assam', lat: 24.8333, lon: 88.6167, region: 'North-East' },
    { name: 'Dibrugarh', state: 'Assam', lat: 27.4728, lon: 94.9142, region: 'North-East' },
    { name: 'Nagaon', state: 'Assam', lat: 26.1558, lon: 92.6789, region: 'North-East' },
    { name: 'Barpeta', state: 'Assam', lat: 26.3167, lon: 90.7167, region: 'North-East' },
    { name: 'Tezpur', state: 'Assam', lat: 26.6204, lon: 92.7781, region: 'North-East' },

    // BIHAR
    { name: 'Patna', state: 'Bihar', lat: 25.5941, lon: 85.1376, region: 'East' },
    { name: 'Gaya', state: 'Bihar', lat: 24.7955, lon: 84.9994, region: 'East' },
    { name: 'Muzaffarpur', state: 'Bihar', lat: 26.1209, lon: 85.3854, region: 'East' },
    { name: 'Darbhanga', state: 'Bihar', lat: 26.1551, lon: 85.8945, region: 'East' },
    { name: 'Madhubani', state: 'Bihar', lat: 26.8200, lon: 86.4753, region: 'East' },
    { name: 'Samtipur', state: 'Bihar', lat: 25.8517, lon: 86.5730, region: 'East' },
    { name: 'Bhagalpur', state: 'Bihar', lat: 25.2833, lon: 86.4667, region: 'East' },
    { name: 'Purnia', state: 'Bihar', lat: 25.7764, lon: 87.4753, region: 'East' },
    { name: 'Katihar', state: 'Bihar', lat: 25.5333, lon: 87.6167, region: 'East' },
    { name: 'Arrah', state: 'Bihar', lat: 25.2461, lon: 84.6651, region: 'East' },
    { name: 'Begusarai', state: 'Bihar', lat: 25.4183, lon: 86.1274, region: 'East' },
    { name: 'Nalanda', state: 'Bihar', lat: 25.1333, lon: 85.4667, region: 'East' },

    // CHHATTISGARH
    { name: 'Raipur', state: 'Chhattisgarh', lat: 21.2514, lon: 81.6296, region: 'Central' },
    { name: 'Bilaspur', state: 'Chhattisgarh', lat: 22.0796, lon: 82.1581, region: 'Central' },
    { name: 'Durg', state: 'Chhattisgarh', lat: 21.1924, lon: 81.2606, region: 'Central' },
    { name: 'Bhilai', state: 'Chhattisgarh', lat: 21.1857, lon: 81.3878, region: 'Central' },
    { name: 'Rajnandgaon', state: 'Chhattisgarh', lat: 22.6428, lon: 81.0428, region: 'Central' },
    { name: 'Jagdalpur', state: 'Chhattisgarh', lat: 19.0883, lon: 82.0289, region: 'Central' },
    { name: 'Raigarh', state: 'Chhattisgarh', lat: 22.2183, lon: 83.4082, region: 'Central' },

    // GOA
    { name: 'Panaji', state: 'Goa', lat: 15.4909, lon: 73.8278, region: 'West' },
    { name: 'Margao', state: 'Goa', lat: 15.2993, lon: 73.9567, region: 'West' },
    { name: 'Vasco da Gama', state: 'Goa', lat: 15.3839, lon: 73.8300, region: 'West' },
    { name: 'Mapusa', state: 'Goa', lat: 15.5831, lon: 73.8175, region: 'West' },

    // GUJARAT
    { name: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lon: 72.5714, region: 'West' },
    { name: 'Surat', state: 'Gujarat', lat: 21.1702, lon: 72.8311, region: 'West' },
    { name: 'Vadodara', state: 'Gujarat', lat: 22.3072, lon: 73.1812, region: 'West' },
    { name: 'Rajkot', state: 'Gujarat', lat: 22.3039, lon: 70.8022, region: 'West' },
    { name: 'Jamnagar', state: 'Gujarat', lat: 22.4539, lon: 70.0883, region: 'West' },
    { name: 'Bhavnagar', state: 'Gujarat', lat: 21.7645, lon: 72.1519, region: 'West' },
    { name: 'Anand', state: 'Gujarat', lat: 22.5644, lon: 72.9289, region: 'West' },
    { name: 'Gandhinagar', state: 'Gujarat', lat: 23.1815, lon: 72.6298, region: 'West' },
    { name: 'Mehsana', state: 'Gujarat', lat: 23.5871, lon: 72.4449, region: 'West' },
    { name: 'Nadiad', state: 'Gujarat', lat: 22.6906, lon: 72.8566, region: 'West' },
    { name: 'Junagadh', state: 'Gujarat', lat: 21.5249, lon: 70.4637, region: 'West' },
    { name: 'Amreli', state: 'Gujarat', lat: 21.6163, lon: 71.2281, region: 'West' },
    { name: 'Surendranagar', state: 'Gujarat', lat: 22.7203, lon: 71.6547, region: 'West' },

    // HARYANA
    { name: 'Faridabad', state: 'Haryana', lat: 28.4089, lon: 77.3178, region: 'North' },
    { name: 'Gurgaon', state: 'Haryana', lat: 28.4595, lon: 77.0266, region: 'North' },
    { name: 'Hisar', state: 'Haryana', lat: 29.1724, lon: 75.7339, region: 'North' },
    { name: 'Rohtak', state: 'Haryana', lat: 28.8955, lon: 76.5631, region: 'North' },
    { name: 'Panchkula', state: 'Haryana', lat: 30.3924, lon: 76.7265, region: 'North' },
    { name: 'Ambala', state: 'Haryana', lat: 30.3776, lon: 76.7749, region: 'North' },
    { name: 'Yamunanagar', state: 'Haryana', lat: 30.1033, lon: 77.2706, region: 'North' },
    { name: 'Karnal', state: 'Haryana', lat: 29.6200, lon: 77.1040, region: 'North' },
    { name: 'Sonipat', state: 'Haryana', lat: 29.0047, lon: 77.0294, region: 'North' },

    // HIMACHAL PRADESH
    { name: 'Shimla', state: 'Himachal Pradesh', lat: 31.1048, lon: 77.1734, region: 'North' },
    { name: 'Mandi', state: 'Himachal Pradesh', lat: 32.2406, lon: 76.9271, region: 'North' },
    { name: 'Solan', state: 'Himachal Pradesh', lat: 30.9041, lon: 77.1748, region: 'North' },
    { name: 'Kangra', state: 'Himachal Pradesh', lat: 32.2206, lon: 76.2586, region: 'North' },
    { name: 'Kullu', state: 'Himachal Pradesh', lat: 32.2206, lon: 77.1086, region: 'North' },
    { name: 'Bilaspur', state: 'Himachal Pradesh', lat: 31.3058, lon: 76.7304, region: 'North' },
    { name: 'Palampur', state: 'Himachal Pradesh', lat: 32.1716, lon: 76.5367, region: 'North' },

    // JHARKHAND
    { name: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lon: 85.2960, region: 'East' },
    { name: 'Dhanbad', state: 'Jharkhand', lat: 23.7957, lon: 86.4304, region: 'East' },
    { name: 'Jamshedpur', state: 'Jharkhand', lat: 22.8046, lon: 86.1823, region: 'East' },
    { name: 'Giridih', state: 'Jharkhand', lat: 24.1903, lon: 85.3298, region: 'East' },
    { name: 'Hazaribagh', state: 'Jharkhand', lat: 23.9968, lon: 85.3620, region: 'East' },
    { name: 'Dumka', state: 'Jharkhand', lat: 24.2713, lon: 87.2571, region: 'East' },
    { name: 'Godda', state: 'Jharkhand', lat: 24.7968, lon: 87.1662, region: 'East' },

    // KARNATAKA
    { name: 'Bangalore', state: 'Karnataka', lat: 12.9716, lon: 77.5946, region: 'South' },
    { name: 'Mysore', state: 'Karnataka', lat: 12.2958, lon: 76.6394, region: 'South' },
    { name: 'Hubli', state: 'Karnataka', lat: 15.3647, lon: 75.0891, region: 'South' },
    { name: 'Gulbarga', state: 'Karnataka', lat: 17.3297, lon: 76.4940, region: 'South' },
    { name: 'Mangalore', state: 'Karnataka', lat: 12.8479, lon: 74.8430, region: 'South' },
    { name: 'Belgaum', state: 'Karnataka', lat: 15.8497, lon: 75.6499, region: 'South' },
    { name: 'Davangere', state: 'Karnataka', lat: 14.4644, lon: 75.9185, region: 'South' },
    { name: 'Tumkur', state: 'Karnataka', lat: 13.2157, lon: 77.1144, region: 'South' },
    { name: 'Bijapur', state: 'Karnataka', lat: 16.8303, lon: 75.7097, region: 'South' },
    { name: 'Hassan', state: 'Karnataka', lat: 13.2010, lon: 75.7345, region: 'South' },
    { name: 'Chikmagalur', state: 'Karnataka', lat: 13.3173, lon: 75.7791, region: 'South' },
    { name: 'Udupi', state: 'Karnataka', lat: 13.3382, lon: 74.7597, region: 'South' },

    // KERALA
    { name: 'Thiruvananthapuram', state: 'Kerala', lat: 8.5241, lon: 76.9366, region: 'South' },
    { name: 'Kochi', state: 'Kerala', lat: 9.9312, lon: 76.2673, region: 'South' },
    { name: 'Kozhikode', state: 'Kerala', lat: 11.2588, lon: 75.7804, region: 'South' },
    { name: 'Kannur', state: 'Kerala', lat: 12.2381, lon: 75.3709, region: 'South' },
    { name: 'Kottayam', state: 'Kerala', lat: 9.5941, lon: 76.5214, region: 'South' },
    { name: 'Ernakulam', state: 'Kerala', lat: 9.9312, lon: 76.2673, region: 'South' },
    { name: 'Pathanamthitta', state: 'Kerala', lat: 9.2713, lon: 76.7580, region: 'South' },
    { name: 'Alappuzha', state: 'Kerala', lat: 9.4981, lon: 76.3388, region: 'South' },
    { name: 'Kollam', state: 'Kerala', lat: 8.8932, lon: 76.5853, region: 'South' },
    { name: 'Malappuram', state: 'Kerala', lat: 10.7867, lon: 76.0790, region: 'South' },

    // MADHYA PRADESH
    { name: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lon: 75.8577, region: 'Central' },
    { name: 'Bhopal', state: 'Madhya Pradesh', lat: 23.1815, lon: 77.4149, region: 'Central' },
    { name: 'Jabalpur', state: 'Madhya Pradesh', lat: 23.1815, lon: 79.9864, region: 'Central' },
    { name: 'Gwalior', state: 'Madhya Pradesh', lat: 26.2183, lon: 78.1627, region: 'Central' },
    { name: 'Ujjain', state: 'Madhya Pradesh', lat: 23.1815, lon: 75.7766, region: 'Central' },
    { name: 'Sager', state: 'Madhya Pradesh', lat: 23.8350, lon: 78.7384, region: 'Central' },
    { name: 'Rewa', state: 'Madhya Pradesh', lat: 24.5439, lon: 81.3045, region: 'Central' },
    { name: 'Katni', state: 'Madhya Pradesh', lat: 23.8297, lon: 80.4215, region: 'Central' },
    { name: 'Damoh', state: 'Madhya Pradesh', lat: 24.4811, lon: 79.6304, region: 'Central' },
    { name: 'Murwara', state: 'Madhya Pradesh', lat: 23.8338, lon: 80.6697, region: 'Central' },

    // MAHARASHTRA
    { name: 'Mumbai', state: 'Maharashtra', lat: 19.0760, lon: 72.8777, region: 'West' },
    { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lon: 73.8567, region: 'West' },
    { name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lon: 79.0882, region: 'Central' },
    { name: 'Aurangabad', state: 'Maharashtra', lat: 19.8762, lon: 75.3433, region: 'Central' },
    { name: 'Nashik', state: 'Maharashtra', lat: 19.9975, lon: 73.7898, region: 'West' },
    { name: 'Thane', state: 'Maharashtra', lat: 19.2183, lon: 72.9781, region: 'West' },
    { name: 'Akola', state: 'Maharashtra', lat: 20.7136, lon: 77.0063, region: 'Central' },
    { name: 'Amravati', state: 'Maharashtra', lat: 20.8530, lon: 77.7539, region: 'Central' },
    { name: 'Jalgaon', state: 'Maharashtra', lat: 21.1787, lon: 75.5596, region: 'West' },
    { name: 'Kolhapur', state: 'Maharashtra', lat: 16.7050, lon: 73.7421, region: 'West' },
    { name: 'Sangli', state: 'Maharashtra', lat: 16.8598, lon: 74.5754, region: 'West' },
    { name: 'Satara', state: 'Maharashtra', lat: 17.6726, lon: 73.9195, region: 'West' },
    { name: 'Solapur', state: 'Maharashtra', lat: 17.6599, lon: 75.9064, region: 'Central' },
    { name: 'Ahmednagar', state: 'Maharashtra', lat: 19.1136, lon: 74.7421, region: 'West' },
    { name: 'Yavatmal', state: 'Maharashtra', lat: 20.4058, lon: 78.1331, region: 'Central' },

    // MANIPUR
    { name: 'Imphal', state: 'Manipur', lat: 24.8170, lon: 94.9062, region: 'North-East' },
    { name: 'Bishnupur', state: 'Manipur', lat: 24.7500, lon: 94.3333, region: 'North-East' },

    // MEGHALAYA
    { name: 'Shillong', state: 'Meghalaya', lat: 25.5788, lon: 91.8933, region: 'North-East' },
    { name: 'Tura', state: 'Meghalaya', lat: 25.5198, lon: 90.2402, region: 'North-East' },

    // MIZORAM
    { name: 'Aizawl', state: 'Mizoram', lat: 23.7271, lon: 93.0978, region: 'North-East' },
    { name: 'Lunglei', state: 'Mizoram', lat: 22.8686, lon: 93.7127, region: 'North-East' },

    // NAGALAND
    { name: 'Kohima', state: 'Nagaland', lat: 25.6114, lon: 94.1086, region: 'North-East' },
    { name: 'Dimapur', state: 'Nagaland', lat: 25.9083, lon: 93.7372, region: 'North-East' },

    // ODISHA
    { name: 'Bhubaneswar', state: 'Odisha', lat: 20.2961, lon: 85.8245, region: 'East' },
    { name: 'Cuttack', state: 'Odisha', lat: 20.4625, lon: 85.8830, region: 'East' },
    { name: 'Rourkela', state: 'Odisha', lat: 22.2297, lon: 84.8540, region: 'East' },
    { name: 'Sambalpur', state: 'Odisha', lat: 21.4667, lon: 83.9833, region: 'East' },
    { name: 'Balasore', state: 'Odisha', lat: 21.4850, lon: 86.9250, region: 'East' },
    { name: 'Angul', state: 'Odisha', lat: 20.8333, lon: 85.1000, region: 'East' },
    { name: 'Bargarh', state: 'Odisha', lat: 21.7833, lon: 83.6333, region: 'East' },

    // PUNJAB
    { name: 'Chandigarh', state: 'Punjab', lat: 30.7333, lon: 76.8235, region: 'North' },
    { name: 'Ludhiana', state: 'Punjab', lat: 30.9010, lon: 75.8573, region: 'North' },
    { name: 'Amritsar', state: 'Punjab', lat: 31.6340, lon: 74.8723, region: 'North' },
    { name: 'Jalandhar', state: 'Punjab', lat: 31.7260, lon: 75.5762, region: 'North' },
    { name: 'Patiala', state: 'Punjab', lat: 30.3398, lon: 76.3899, region: 'North' },
    { name: 'Bathinda', state: 'Punjab', lat: 29.9870, lon: 74.9439, region: 'North' },
    { name: 'Hoshiarpur', state: 'Punjab', lat: 31.5289, lon: 75.9239, region: 'North' },
    { name: 'Moga', state: 'Punjab', lat: 30.8189, lon: 75.2231, region: 'North' },

    // RAJASTHAN
    { name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lon: 75.7873, region: 'North' },
    { name: 'Jodhpur', state: 'Rajasthan', lat: 26.2389, lon: 73.0243, region: 'North-West' },
    { name: 'Udaipur', state: 'Rajasthan', lat: 24.5854, lon: 73.7125, region: 'North-West' },
    { name: 'Ajmer', state: 'Rajasthan', lat: 26.4499, lon: 74.6399, region: 'North' },
    { name: 'Bikaner', state: 'Rajasthan', lat: 28.0229, lon: 71.8305, region: 'North-West' },
    { name: 'Kota', state: 'Rajasthan', lat: 25.2138, lon: 75.8648, region: 'North' },
    { name: 'Bhilwara', state: 'Rajasthan', lat: 25.3400, lon: 74.6311, region: 'North' },
    { name: 'Barmer', state: 'Rajasthan', lat: 25.9191, lon: 71.3961, region: 'North-West' },
    { name: 'Jaisalmer', state: 'Rajasthan', lat: 26.9124, lon: 70.9055, region: 'North-West' },
    { name: 'Alwar', state: 'Rajasthan', lat: 27.5673, lon: 76.6249, region: 'North' },
    { name: 'Sikar', state: 'Rajasthan', lat: 27.6094, lon: 75.1441, region: 'North' },
    { name: 'Pali', state: 'Rajasthan', lat: 25.7691, lon: 73.3221, region: 'North-West' },
    { name: 'Tonk', state: 'Rajasthan', lat: 26.1686, lon: 75.6277, region: 'North' },
    { name: 'Nagaur', state: 'Rajasthan', lat: 27.1957, lon: 73.7289, region: 'North-West' },
    { name: 'Sirohi', state: 'Rajasthan', lat: 24.8847, lon: 72.7997, region: 'North-West' },

    // SIKKIM
    { name: 'Gangtok', state: 'Sikkim', lat: 27.5330, lon: 88.6139, region: 'North-East' },
    { name: 'Pelling', state: 'Sikkim', lat: 27.7600, lon: 88.2358, region: 'North-East' },

    // TAMIL NADU
    { name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lon: 80.2707, region: 'South' },
    { name: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0066, lon: 76.9655, region: 'South' },
    { name: 'Madurai', state: 'Tamil Nadu', lat: 9.9252, lon: 78.1198, region: 'South' },
    { name: 'Tiruchirappalli', state: 'Tamil Nadu', lat: 10.7905, lon: 78.7047, region: 'South' },
    { name: 'Salem', state: 'Tamil Nadu', lat: 11.6643, lon: 78.1460, region: 'South' },
    { name: 'Erode', state: 'Tamil Nadu', lat: 11.3410, lon: 77.7172, region: 'South' },
    { name: 'Tirunelveli', state: 'Tamil Nadu', lat: 8.7139, lon: 77.7567, region: 'South' },
    { name: 'Thoothukudi', state: 'Tamil Nadu', lat: 8.7642, lon: 78.1348, region: 'South' },
    { name: 'Vellore', state: 'Tamil Nadu', lat: 12.9689, lon: 79.1288, region: 'South' },
    { name: 'Cuddalore', state: 'Tamil Nadu', lat: 11.7502, lon: 79.7674, region: 'South' },
    { name: 'Kancheepuram', state: 'Tamil Nadu', lat: 12.8342, lon: 79.7029, region: 'South' },
    { name: 'Villupuram', state: 'Tamil Nadu', lat: 12.9639, lon: 79.4969, region: 'South' },

    // TELANGANA
    { name: 'Hyderabad', state: 'Telangana', lat: 17.3850, lon: 78.4867, region: 'South' },
    { name: 'Warangal', state: 'Telangana', lat: 17.9689, lon: 79.5941, region: 'South' },
    { name: 'Khammam', state: 'Telangana', lat: 17.3570, lon: 80.4968, region: 'South' },
    { name: 'Nizamabad', state: 'Telangana', lat: 19.2769, lon: 78.1313, region: 'South' },
    { name: 'Karimnagar', state: 'Telangana', lat: 18.4344, lon: 78.8323, region: 'South' },

    // TRIPURA
    { name: 'Agartala', state: 'Tripura', lat: 23.8103, lon: 91.2868, region: 'North-East' },
    { name: 'Udaipur', state: 'Tripura', lat: 23.5431, lon: 91.4337, region: 'North-East' },

    // UTTAR PRADESH
    { name: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lon: 80.9462, region: 'North' },
    { name: 'Kanpur', state: 'Uttar Pradesh', lat: 25.4358, lon: 80.3456, region: 'North' },
    { name: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lon: 78.0081, region: 'North' },
    { name: 'Meerut', state: 'Uttar Pradesh', lat: 28.9845, lon: 77.7064, region: 'North' },
    { name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3200, lon: 82.9789, region: 'North' },
    { name: 'Ghaziabad', state: 'Uttar Pradesh', lat: 28.6692, lon: 77.4538, region: 'North' },
    { name: 'Noida', state: 'Uttar Pradesh', lat: 28.5355, lon: 77.3910, region: 'North' },
    { name: 'Allahabad', state: 'Uttar Pradesh', lat: 25.4358, lon: 81.8463, region: 'North' },
    { name: 'Bareilly', state: 'Uttar Pradesh', lat: 28.3670, lon: 79.4304, region: 'North' },
    { name: 'Moradabad', state: 'Uttar Pradesh', lat: 28.8386, lon: 77.7597, region: 'North' },
    { name: 'Azamgarh', state: 'Uttar Pradesh', lat: 26.0730, lon: 83.1860, region: 'North' },
    { name: 'Gorakhpur', state: 'Uttar Pradesh', lat: 26.7597, lon: 83.3667, region: 'North' },
    { name: 'Jhansi', state: 'Uttar Pradesh', lat: 25.4484, lon: 78.5685, region: 'North' },
    { name: 'Mathura', state: 'Uttar Pradesh', lat: 27.4924, lon: 77.6737, region: 'North' },
    { name: 'Saharanpur', state: 'Uttar Pradesh', lat: 29.9689, lon: 77.5556, region: 'North' },
    { name: 'Aligarh', state: 'Uttar Pradesh', lat: 27.8974, lon: 77.2958, region: 'North' },
    { name: 'Etawah', state: 'Uttar Pradesh', lat: 26.7788, lon: 79.0076, region: 'North' },
    { name: 'Muzaffarnagar', state: 'Uttar Pradesh', lat: 29.4735, lon: 77.7064, region: 'North' },

    // UTTARAKHAND
    { name: 'Dehradun', state: 'Uttarakhand', lat: 30.3165, lon: 78.0322, region: 'North' },
    { name: 'Haridwar', state: 'Uttarakhand', lat: 29.9457, lon: 78.1642, region: 'North' },
    { name: 'Haldwani', state: 'Uttarakhand', lat: 29.2167, lon: 79.5167, region: 'North' },
    { name: 'Roorkee', state: 'Uttarakhand', lat: 29.8564, lon: 77.8877, region: 'North' },
    { name: 'Rishikesh', state: 'Uttarakhand', lat: 30.0896, lon: 78.2676, region: 'North' },

    // WEST BENGAL
    { name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lon: 88.3639, region: 'East' },
    { name: 'Howrah', state: 'West Bengal', lat: 22.5958, lon: 88.2636, region: 'East' },
    { name: 'Asansol', state: 'West Bengal', lat: 23.6804, lon: 86.9641, region: 'East' },
    { name: 'Durgapur', state: 'West Bengal', lat: 23.8103, lon: 87.3167, region: 'East' },
    { name: 'Siliguri', state: 'West Bengal', lat: 26.7271, lon: 88.3953, region: 'North-East' },
    { name: 'Darjeeling', state: 'West Bengal', lat: 27.0410, lon: 88.2663, region: 'North-East' },
    { name: 'Jalpaiguri', state: 'West Bengal', lat: 26.5203, lon: 88.7253, region: 'North-East' },
    { name: 'Cooch Behar', state: 'West Bengal', lat: 26.3247, lon: 89.0050, region: 'North-East' },
    { name: 'Malda', state: 'West Bengal', lat: 25.0193, lon: 88.1353, region: 'East' },
    { name: 'Murshidabad', state: 'West Bengal', lat: 24.1733, lon: 88.2500, region: 'East' },
    { name: 'Burdwan', state: 'West Bengal', lat: 23.2401, lon: 87.7669, region: 'East' },
    { name: 'Birbhum', state: 'West Bengal', lat: 23.9641, lon: 87.3167, region: 'East' },
    { name: 'Bankura', state: 'West Bengal', lat: 23.8547, lon: 87.0707, region: 'East' },
    { name: 'Purulia', state: 'West Bengal', lat: 23.4833, lon: 86.3667, region: 'East' },

    // LADAKH (NEW UNION TERRITORY)
    { name: 'Leh', state: 'Ladakh', lat: 34.1526, lon: 77.5771, region: 'North' },
    { name: 'Kargil', state: 'Ladakh', lat: 34.5641, lon: 76.1119, region: 'North' },

    // JAMMU & KASHMIR
    { name: 'Srinagar', state: 'Jammu & Kashmir', lat: 34.0837, lon: 74.7973, region: 'North' },
    { name: 'Jammu', state: 'Jammu & Kashmir', lat: 32.7266, lon: 75.5762, region: 'North' },
    { name: 'Anantnag', state: 'Jammu & Kashmir', lat: 33.7298, lon: 75.4889, region: 'North' },
    { name: 'Sopore', state: 'Jammu & Kashmir', lat: 34.2847, lon: 74.5136, region: 'North' },

    // DELHI
    { name: 'Delhi', state: 'Delhi', lat: 28.7041, lon: 77.1025, region: 'North' },
    { name: 'New Delhi', state: 'Delhi', lat: 28.6139, lon: 77.2090, region: 'North' },

    // PUDUCHERRY
    { name: 'Puducherry', state: 'Puducherry', lat: 12.0657, lon: 79.8711, region: 'South' },
    { name: 'Yanam', state: 'Puducherry', lat: 14.1833, lon: 79.8500, region: 'South' },
    { name: 'Karaikal', state: 'Puducherry', lat: 10.9289, lon: 79.1417, region: 'South' },

    // ANDAMAN & NICOBAR ISLANDS
    { name: 'Port Blair', state: 'Andaman & Nicobar Islands', lat: 11.7401, lon: 92.7784, region: 'South' },

    // LAKSHADWEEP
    { name: 'Kavaratti', state: 'Lakshadweep', lat: 10.5667, lon: 72.6417, region: 'South' }
];

/**
 * Get all unique states
 * @returns {Array} Array of state names
 */
function getAllStates() {
    const states = new Set(INDIAN_CITIES.map(city => city.state));
    return Array.from(states).sort();
}

/**
 * Get cities by state
 * @param {String} stateName - Name of the state
 * @returns {Array} Array of cities in that state
 */
function getCitiesByState(stateName) {
    return INDIAN_CITIES.filter(city => city.state === stateName)
        .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Get all cities sorted by name
 * @returns {Array} Sorted array of all cities
 */
function getAllCities() {
    return INDIAN_CITIES.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Search cities by name
 * @param {String} query - Search query
 * @returns {Array} Matching cities
 */
function searchCities(query) {
    const lowerQuery = query.toLowerCase();
    return INDIAN_CITIES.filter(city =>
        city.name.toLowerCase().includes(lowerQuery) ||
        city.state.toLowerCase().includes(lowerQuery)
    ).sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Get city by name
 * @param {String} cityName - City name
 * @returns {Object} City object or null
 */
function getCityByName(cityName) {
    return INDIAN_CITIES.find(city =>
        city.name.toLowerCase() === cityName.toLowerCase()
    );
}

/**
 * Get weather description for Indian regions
 * @param {String} weatherMain - Weather condition
 * @returns {String} Hindi/Regional name if available
 */
function getLocalWeatherName(weatherMain) {
    const localNames = {
        'Clear': 'साफ़ (Clear)',
        'Clouds': 'बादल (Cloudy)',
        'Rain': 'बारिश (Rainy)',
        'Drizzle': 'हल्की बारिश (Drizzle)',
        'Thunderstorm': 'तूफान (Thunderstorm)',
        'Snow': 'बर्फ़ (Snowy)',
        'Mist': 'कोहरा (Misty)',
        'Smoke': 'धुआँ (Smoke)',
        'Haze': 'धुंध (Haze)',
        'Dust': 'धूल (Dust)',
        'Fog': 'कोहरा (Fog)',
        'Sand': 'बालू (Sand)',
        'Ash': 'राख (Ash)',
        'Squall': 'तेज़ हवा (Squall)',
        'Tornado': 'बवंडर (Tornado)',
    };

    return localNames[weatherMain] || weatherMain;
}
