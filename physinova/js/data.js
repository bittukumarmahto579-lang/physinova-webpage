const JOBS_DATA=[
{id:'indian-army',name:'Indian Army',category:'Defence',icon:'🎖️',age:{min:17.5,max:21},education:'10th/12th Pass',height:{male:157,female:152},weight:{male:49.9,female:42},chest:{male:77,female:null},running:{distance:'5 km',time:'25 min'},longJump:'4.5 m',highJump:'1.2 m',selectionProcess:['Physical Fitness Test','Medical Test','Written Exam','Interview'],physicalTests:['Running 5km','Pull-ups','Zig-Zag Balance','Half Turn Ditch']},
{id:'agniveer',name:'Agniveer',category:'Defence',icon:'⚔️',age:{min:17.5,max:23},education:'10th/12th Pass',height:{male:157,female:152},weight:{male:49.9,female:42},chest:{male:77,female:null},running:{distance:'1.6 km',time:'5 min 30 sec'},longJump:'4.5 m',highJump:'1.2 m',selectionProcess:['Physical Test','Medical Test','Written Exam','Merit List'],physicalTests:['1.6km Run','Pull-ups','Beam','9 ft Ditch','Zig-Zag Balance']},
{id:'territorial-army',name:'Territorial Army',category:'Defence',icon:'🛡️',age:{min:18,max:42},education:'Graduate',height:{male:160,female:152},weight:{male:50,female:42},chest:{male:77,female:null},running:{distance:'5 km',time:'30 min'},longJump:'4 m',highJump:'1.2 m',selectionProcess:['PST','PET','Medical','Interview','SSB'],physicalTests:['1.6km Run','Push-ups','Sit-ups','Chin-ups']},
{id:'state-police',name:'State Police',category:'Police',icon:'👮',age:{min:18,max:25},education:'12th Pass / Graduate',height:{male:168,female:155},weight:{male:55,female:45},chest:{male:79,female:null},running:{distance:'1.6 km',time:'6 min'},longJump:'3.8 m',highJump:'1.2 m',selectionProcess:['PST','PET','Written Exam','Medical','Interview'],physicalTests:['1.6km Running','Long Jump','High Jump','Shot Put']},
{id:'delhi-police',name:'Delhi Police',category:'Police',icon:'🚔',age:{min:18,max:25},education:'12th Pass',height:{male:170,female:155},weight:{male:55,female:45},chest:{male:81,female:null},running:{distance:'1.6 km',time:'6 min 30 sec'},longJump:'3.8 m',highJump:'1.2 m',selectionProcess:['PST','PE&T','Written Exam','Medical','Document Verification'],physicalTests:['1.6km Race','Long Jump','High Jump','Push-ups']},
{id:'haryana-police',name:'Haryana Police',category:'Police',icon:'🔵',age:{min:18,max:25},education:'12th Pass',height:{male:170,female:158},weight:{male:56,female:45},chest:{male:81,female:null},running:{distance:'2.5 km',time:'10 min'},longJump:'3.8 m',highJump:'1.1 m',selectionProcess:['Physical Test','Knowledge Test','Medical','Scrutiny'],physicalTests:['2.5km Race','Long Jump','High Jump','Sit-ups']},
{id:'up-police',name:'UP Police',category:'Police',icon:'🔴',age:{min:18,max:22},education:'Graduate',height:{male:168,female:152},weight:{male:50,female:40},chest:{male:79,female:null},running:{distance:'4.8 km',time:'25 min'},longJump:'4 m',highJump:'1.2 m',selectionProcess:['PST','PET','Written Exam','Medical','Document Verification'],physicalTests:['4.8km Running','Long Jump','High Jump','Push-ups','Sit-ups']},
{id:'bsf',name:'BSF',category:'CAPF',icon:'🎖️',age:{min:18,max:23},education:'10th Pass',height:{male:170,female:155},weight:{male:55,female:45},chest:{male:80,female:null},running:{distance:'5 km',time:'24 min'},longJump:'11 ft',highJump:'3.5 ft',selectionProcess:['PST','PET','Written Exam','Medical','DV'],physicalTests:['5km Race','1.6km Run','Pull-ups','Long Jump','High Jump']},
{id:'crpf',name:'CRPF',category:'CAPF',icon:'🟠',age:{min:18,max:23},education:'10th Pass',height:{male:170,female:155},weight:{male:55,female:45},chest:{male:80,female:null},running:{distance:'5 km',time:'24 min'},longJump:'11 ft',highJump:'3.5 ft',selectionProcess:['PST','PET','Written Exam','Medical'],physicalTests:['5km Race','1.6km Run','Pull-ups','Long Jump']},
{id:'cisf',name:'CISF',category:'CAPF',icon:'🟡',age:{min:18,max:23},education:'10th Pass',height:{male:170,female:155},weight:{male:55,female:45},chest:{male:80,female:null},running:{distance:'5 km',time:'24 min'},longJump:'11 ft',highJump:'3.5 ft',selectionProcess:['PST','PET','Written Exam','Medical'],physicalTests:['5km Race','1.6km Run','Pull-ups','Long Jump']},
{id:'itbp',name:'ITBP',category:'CAPF',icon:'🏔️',age:{min:18,max:23},education:'10th Pass',height:{male:163,female:155},weight:{male:55,female:45},chest:{male:80,female:null},running:{distance:'5 km',time:'24 min'},longJump:'11 ft',highJump:'3.5 ft',selectionProcess:['PST','PET','Written Exam','Medical'],physicalTests:['5km Race','1.6km Run','Pull-ups','Long Jump']},
{id:'ssb',name:'SSB',category:'CAPF',icon:'⭐',age:{min:18,max:23},education:'10th Pass',height:{male:170,female:155},weight:{male:55,female:45},chest:{male:80,female:null},running:{distance:'5 km',time:'24 min'},longJump:'11 ft',highJump:'3.5 ft',selectionProcess:['PST','PET','Written Exam','Medical'],physicalTests:['5km Race','1.6km Run','Pull-ups','Long Jump']},
{id:'ssc-gd',name:'SSC GD',category:'Other',icon:'🏅',age:{min:18,max:23},education:'10th Pass',height:{male:170,female:155},weight:{male:55,female:45},chest:{male:80,female:null},running:{distance:'5 km',time:'24 min'},longJump:'11 ft',highJump:'3.5 ft',selectionProcess:['PET/PST','Written Exam','Medical','DV'],physicalTests:['5km Race','Long Jump','High Jump']},
{id:'rpf',name:'RPF',category:'Other',icon:'🚂',age:{min:18,max:25},education:'12th Pass',height:{male:165,female:155},weight:{male:50,female:40},chest:{male:79,female:null},running:{distance:'1.6 km',time:'5 min 30 sec'},longJump:'3.8 m',highJump:'1.2 m',selectionProcess:['PET','PMT','Written Exam','Medical'],physicalTests:['1.6km Run','Long Jump','High Jump','Sit-ups']},
{id:'fire-dept',name:'Fire Department',category:'Other',icon:'🚒',age:{min:18,max:27},education:'12th Pass',height:{male:165,female:155},weight:{male:50,female:45},chest:{male:79,female:null},running:{distance:'1.6 km',time:'6 min'},longJump:'3.8 m',highJump:'1.2 m',selectionProcess:['Physical Test','Written Exam','Medical'],physicalTests:['Running','Long Jump','High Jump','Push-ups']},
{id:'forest-guard',name:'Forest Guard',category:'Other',icon:'🌲',age:{min:18,max:30},education:'12th Pass',height:{male:163,female:150},weight:{male:50,female:40},chest:{male:79,female:null},running:{distance:'5 km',time:'25 min'},longJump:'4 m',highJump:'1.2 m',selectionProcess:['Physical Test','Written Exam','Medical'],physicalTests:['5km Race','Long Jump','High Jump']},
{id:'jail-warder',name:'Jail Warder',category:'Other',icon:'🔒',age:{min:18,max:30},education:'12th Pass',height:{male:163,female:150},weight:{male:50,female:40},chest:{male:79,female:null},running:{distance:'1.6 km',time:'7 min'},longJump:'3.5 m',highJump:'1.1 m',selectionProcess:['Physical Test','Written Exam','Medical'],physicalTests:['1.6km Run','Long Jump','Push-ups']}
];

const PHYSICAL_TESTS=[
{id:'running',name:'Running',icon:'🏃',desc:'Cardiovascular endurance test',standards:[{level:'Excellent',value:'5km in <20 min',color:'#16A34A'},{level:'Good',value:'5km in 20-25 min',color:'#2563EB'},{level:'Average',value:'5km in 25-30 min',color:'#F59E0B'},{level:'Poor',value:'5km in >30 min',color:'#DC2626'}],instructions:['Start with 2km and gradually increase','Maintain steady pace','Practice daily','Stay hydrated'],muscles:['Quadriceps','Hamstrings','Calves','Core']},
{id:'sprint',name:'Sprint',icon:'⚡',desc:'Explosive speed test',standards:[{level:'Excellent',value:'100m in <12s',color:'#16A34A'},{level:'Good',value:'100m in 12-14s',color:'#2563EB'},{level:'Average',value:'100m in 14-16s',color:'#F59E0B'},{level:'Poor',value:'100m in >16s',color:'#DC2626'}],instructions:['Warm up properly','Focus on explosive start','Practice reaction time'],muscles:['Quadriceps','Hamstrings','Glutes','Calves']},
{id:'pushups',name:'Push-ups',icon:'💪',desc:'Upper body strength test',standards:[{level:'Excellent',value:'40+ reps',color:'#16A34A'},{level:'Good',value:'30-39 reps',color:'#2563EB'},{level:'Average',value:'20-29 reps',color:'#F59E0B'},{level:'Poor',value:'<20 reps',color:'#DC2626'}],instructions:['Keep body straight','Full range of motion','Breathe properly','Start with 3 sets'],muscles:['Chest','Triceps','Shoulders','Core']},
{id:'situps',name:'Sit-ups',icon:'🏋️',desc:'Core strength test',standards:[{level:'Excellent',value:'50+ reps',color:'#16A34A'},{level:'Good',value:'35-49 reps',color:'#2563EB'},{level:'Average',value:'25-34 reps',color:'#F59E0B'},{level:'Poor',value:'<25 reps',color:'#DC2626'}],instructions:['Bend knees at 90°','Touch elbows to knees','Do not pull neck','Control the movement'],muscles:['Abs','Hip Flexors','Obliques']},
{id:'pullups',name:'Pull-ups',icon:'🏋️‍♂️',desc:'Upper body strength test',standards:[{level:'Excellent',value:'15+ reps',color:'#16A34A'},{level:'Good',value:'10-14 reps',color:'#2563EB'},{level:'Average',value:'6-9 reps',color:'#F59E0B'},{level:'Poor',value:'<6 reps',color:'#DC2626'}],instructions:['Full grip on bar','Pull chin above bar','Control the descent','Avoid swinging'],muscles:['Lats','Biceps','Forearms','Core']},
{id:'squats',name:'Squats',icon:'🦵',desc:'Lower body strength test',standards:[{level:'Excellent',value:'50+ reps',color:'#16A34A'},{level:'Good',value:'35-49 reps',color:'#2563EB'},{level:'Average',value:'25-34 reps',color:'#F59E0B'},{level:'Poor',value:'<25 reps',color:'#DC2626'}],instructions:['Feet shoulder-width apart','Go parallel to ground','Keep chest up','Push through heels'],muscles:['Quadriceps','Hamstrings','Glutes','Core']},
{id:'long-jump',name:'Long Jump',icon:'🦘',desc:'Explosive leg power test',standards:[{level:'Excellent',value:'>5 meters',color:'#16A34A'},{level:'Good',value:'4-5 meters',color:'#2563EB'},{level:'Average',value:'3.5-4 meters',color:'#F59E0B'},{level:'Poor',value:'<3.5 meters',color:'#DC2626'}],instructions:['Build momentum with run-up','Jump off one foot','Land on both feet','Practice takeoff'],muscles:['Quadriceps','Hamstrings','Calves','Glutes']},
{id:'high-jump',name:'High Jump',icon:'🔺',desc:'Vertical leap test',standards:[{level:'Excellent',value:'>1.5 meters',color:'#16A34A'},{level:'Good',value:'1.2-1.5 meters',color:'#2563EB'},{level:'Average',value:'1-1.2 meters',color:'#F59E0B'},{level:'Poor',value:'<1 meter',color:'#DC2626'}],instructions:['Practice Fosbury Flop','Build approach speed','Focus on takeoff','Land safely'],muscles:['Quadriceps','Calves','Glutes','Core']},
{id:'shotput',name:'Shot Put',icon:'🏋️',desc:'Upper body power test',standards:[{level:'Excellent',value:'>10 meters',color:'#16A34A'},{level:'Good',value:'7-10 meters',color:'#2563EB'},{level:'Average',value:'5-7 meters',color:'#F59E0B'},{level:'Poor',value:'<5 meters',color:'#DC2626'}],instructions:['Use proper grip','Rotate body for power','Release at 45° angle','Practice technique'],muscles:['Shoulders','Triceps','Core','Legs']},
{id:'walking',name:'Speed Walking',icon:'🚶',desc:'Endurance and pace test',standards:[{level:'Excellent',value:'5km in <40 min',color:'#16A34A'},{level:'Good',value:'5km in 40-50 min',color:'#2563EB'},{level:'Average',value:'5km in 50-60 min',color:'#F59E0B'},{level:'Poor',value:'5km in >60 min',color:'#DC2626'}],instructions:['Maintain brisk pace','Swing arms naturally','Walk heel-to-toe','Stay consistent'],muscles:['Calves','Glutes','Core','Heart']},
{id:'cycling',name:'Cycling',icon:'🚴',desc:'Cardiovascular and leg endurance',standards:[{level:'Excellent',value:'20km in <40 min',color:'#16A34A'},{level:'Good',value:'20km in 40-50 min',color:'#2563EB'},{level:'Average',value:'20km in 50-60 min',color:'#F59E0B'},{level:'Poor',value:'20km in >60 min',color:'#DC2626'}],instructions:['Adjust seat height','Maintain steady cadence','Start shorter','Stay hydrated'],muscles:['Quadriceps','Hamstrings','Calves','Glutes']},
{id:'swimming',name:'Swimming',icon:'🏊',desc:'Full body endurance test',standards:[{level:'Excellent',value:'500m in <10 min',color:'#16A34A'},{level:'Good',value:'500m in 10-15 min',color:'#2563EB'},{level:'Average',value:'500m in 15-20 min',color:'#F59E0B'},{level:'Poor',value:'500m in >20 min',color:'#DC2626'}],instructions:['Practice breathing','Focus on stroke','Start shorter laps','Build gradually'],muscles:['Full Body','Core','Arms','Legs']}
];

const EXERCISES=[
{id:1,name:'Push-ups',cat:'Strength',diff:'Beginner',target:'Chest, Triceps',sets:'3',reps:'10-20',rest:'60s',how:'Keep body straight, lower chest to ground, push back up.',safety:'Warm up wrists first. Stop if shoulder pain.',icon:'💪'},
{id:2,name:'Pull-ups',cat:'Strength',diff:'Intermediate',target:'Back, Biceps',sets:'3',reps:'5-15',rest:'90s',how:'Hang from bar, pull chin above bar, lower with control.',safety:'Use proper grip. Avoid swinging.',icon:'🏋️'},
{id:3,name:'Bodyweight Squats',cat:'Strength',diff:'Beginner',target:'Quads, Glutes',sets:'3',reps:'15-25',rest:'60s',how:'Feet shoulder-width, go parallel, push through heels.',safety:'Keep knees aligned with toes.',icon:'🦵'},
{id:4,name:'Lunges',cat:'Strength',diff:'Beginner',target:'Quads, Glutes',sets:'3',reps:'12 each leg',rest:'60s',how:'Step forward, lower back knee to ground, push back up.',safety:'Keep front knee behind toes.',icon:'🦵'},
{id:5,name:'Plank',cat:'Core',diff:'Beginner',target:'Core, Shoulders',sets:'3',reps:'30-60s hold',rest:'45s',how:'Hold straight body on forearms and toes.',safety:'Do not let hips sag.',icon:'🧘'},
{id:6,name:'Crunches',cat:'Core',diff:'Beginner',target:'Abs',sets:'3',reps:'20-30',rest:'45s',how:'Lie on back, lift shoulders, squeeze abs.',safety:'Do not pull on neck.',icon:'🏋️'},
{id:7,name:'Burpees',cat:'Endurance',diff:'Advanced',target:'Full Body',sets:'3',reps:'10-15',rest:'90s',how:'Squat, jump to plank, push-up, jump forward, jump up.',safety:'Modify if needed. Warm up properly.',icon:'🔥'},
{id:8,name:'Mountain Climbers',cat:'Endurance',diff:'Intermediate',target:'Core, Cardio',sets:'3',reps:'20 each leg',rest:'60s',how:'In plank, drive knees to chest alternately.',safety:'Keep core tight.',icon:'⛰️'},
{id:9,name:'Jumping Jacks',cat:'Endurance',diff:'Beginner',target:'Full Body',sets:'3',reps:'30-50',rest:'45s',how:'Jump feet apart while raising arms, then return.',safety:'Land softly.',icon:'⭐'},
{id:10,name:'High Knees',cat:'Running',diff:'Beginner',target:'Legs, Cardio',sets:'3',reps:'30s each',rest:'30s',how:'Run in place lifting knees to hip height.',safety:'Keep posture upright.',icon:'🏃'},
{id:11,name:'Butt Kicks',cat:'Running',diff:'Beginner',target:'Hamstrings',sets:'3',reps:'30s each',rest:'30s',how:'Run in place kicking heels to glutes.',safety:'Keep controlled pace.',icon:'🏃'},
{id:12,name:'Box Jumps',cat:'Jump Training',diff:'Intermediate',target:'Legs, Power',sets:'3',reps:'10-15',rest:'90s',how:'Jump onto elevated surface, land softly, step down.',safety:'Start with low box.',icon:'📦'},
{id:13,name:'Jump Squats',cat:'Jump Training',diff:'Intermediate',target:'Legs, Power',sets:'3',reps:'10-15',rest:'90s',how:'Squat then explode upward into a jump.',safety:'Land softly with bent knees.',icon:'🦘'},
{id:14,name:'Calf Raises',cat:'Strength',diff:'Beginner',target:'Calves',sets:'3',reps:'20-30',rest:'45s',how:'Stand on edge, rise on toes, lower down.',safety:'Hold railing for balance.',icon:'🦶'},
{id:15,name:'Tricep Dips',cat:'Strength',diff:'Intermediate',target:'Triceps, Chest',sets:'3',reps:'10-15',rest:'60s',how:'Hands on chair edge, lower body, push up.',safety:'Keep elbows close.',icon:'💪'},
{id:16,name:'Leg Raises',cat:'Core',diff:'Intermediate',target:'Lower Abs',sets:'3',reps:'12-20',rest:'60s',how:'Lie on back, raise legs to 90°, lower slowly.',safety:'Keep lower back pressed down.',icon:'🦵'},
{id:17,name:'Stretching Routine',cat:'Flexibility',diff:'Beginner',target:'Full Body',sets:'1',reps:'10-15 min',rest:'N/A',how:'Hold each stretch 30 seconds. Focus on major muscle groups.',safety:'Never bounce. Mild tension only.',icon:'🧘'},
{id:18,name:'Dynamic Warm-up',cat:'Flexibility',diff:'Beginner',target:'Full Body',sets:'1',reps:'5-10 min',rest:'N/A',how:'Arm circles, leg swings, hip rotations, light jogging.',safety:'Do before every workout.',icon:'🔄'},
{id:19,name:'Sit-ups',cat:'Core',diff:'Beginner',target:'Abs, Hip Flexors',sets:'3',reps:'20-40',rest:'60s',how:'Lie on back, knees bent, sit all the way up.',safety:'Do not pull on neck.',icon:'🏋️'},
{id:20,name:'Long Jump Practice',cat:'Jump Training',diff:'Intermediate',target:'Legs, Power',sets:'5',reps:'3 jumps',rest:'2 min',how:'Build approach, take off one foot, land on both.',safety:'Practice on soft surface.',icon:'🦘'}
];

const WORKOUT_PLANS={
beginner:{name:'Beginner Plan',weeks:'4 weeks',schedule:[
{time:'06:00 AM',activity:'Wake Up & Hydrate',dur:'5 min'},
{time:'06:05 AM',activity:'Dynamic Warm-up',dur:'10 min'},
{time:'06:15 AM',activity:'Easy Running',dur:'15 min'},
{time:'06:30 AM',activity:'Push-ups (3×10)',dur:'5 min'},
{time:'06:35 AM',activity:'Squats (3×15)',dur:'5 min'},
{time:'06:40 AM',activity:'Plank Hold',dur:'3 min'},
{time:'06:43 AM',activity:'Stretching',dur:'7 min'},
{time:'06:50 AM',activity:'Cool Down',dur:'10 min'}
]},
intermediate:{name:'Intermediate Plan',weeks:'6 weeks',schedule:[
{time:'05:30 AM',activity:'Wake Up & Hydrate',dur:'5 min'},
{time:'05:35 AM',activity:'Dynamic Warm-up',dur:'10 min'},
{time:'05:45 AM',activity:'Tempo Running',dur:'25 min'},
{time:'06:10 AM',activity:'Push-ups (4×15)',dur:'8 min'},
{time:'06:18 AM',activity:'Pull-ups (3×8)',dur:'5 min'},
{time:'06:23 AM',activity:'Squats (4×20)',dur:'8 min'},
{time:'06:31 AM',activity:'Core Circuit',dur:'10 min'},
{time:'06:41 AM',activity:'Jump Training',dur:'10 min'},
{time:'06:51 AM',activity:'Stretching & Cool Down',dur:'10 min'}
]},
advanced:{name:'Advanced Plan',weeks:'8 weeks',schedule:[
{time:'05:00 AM',activity:'Wake Up & Hydrate',dur:'5 min'},
{time:'05:05 AM',activity:'Dynamic Warm-up',dur:'10 min'},
{time:'05:15 AM',activity:'Interval Running',dur:'30 min'},
{time:'05:45 AM',activity:'Push-ups (5×20)',dur:'10 min'},
{time:'05:55 AM',activity:'Pull-ups (4×12)',dur:'8 min'},
{time:'06:03 AM',activity:'Squats (4×25)',dur:'8 min'},
{time:'06:11 AM',activity:'Plyometric Training',dur:'15 min'},
{time:'06:26 AM',activity:'Core + Abs',dur:'12 min'},
{time:'06:38 AM',activity:'Shot Put Practice',dur:'10 min'},
{time:'06:48 AM',activity:'Stretching & Recovery',dur:'12 min'}
]}
};

const BADGES=[
{id:'first-run',name:'First Run',icon:'🏃',desc:'Complete your first run',xp:50},
{id:'7-day-streak',name:'7-Day Streak',icon:'🔥',desc:'Workout 7 consecutive days',xp:200},
{id:'100-pushups',name:'100 Push-ups',icon:'💪',desc:'Complete 100 push-ups in a session',xp:150},
{id:'personal-best',name:'Personal Best',icon:'🏆',desc:'Beat your personal best record',xp:100},
{id:'physical-ready',name:'Physical Ready',icon:'🥇',desc:'Score 80%+ on mock test',xp:300},
{id:'dedicated',name:'Dedicated',icon:'⭐',desc:'Complete 50 workouts',xp:250},
{id:'speed-demon',name:'Speed Demon',icon:'⚡',desc:'Run 1km in under 4 minutes',xp:150},
{id:'jump-master',name:'Jump Master',icon:'🦘',desc:'Achieve 5m+ long jump',xp:200}
];

const RECRUITMENT=[
{id:1,type:'New Vacancy',title:'BSF Head Constable 2026',date:'2026-08-15',desc:'BSF released notification for 1500+ Head Constable posts.'},
{id:2,type:'Application Start',title:'SSC GD Constable 2026',date:'2026-08-10',desc:'Online application started for SSC GD 2026.'},
{id:3,type:'Last Date',title:'CRPF ASI/Head Constable',date:'2026-08-20',desc:'Last date to apply is 20th August 2026.'},
{id:4,type:'Admit Card',title:'Delhi Police Constable',date:'2026-08-12',desc:'Admit card released for physical test.'},
{id:5,type:'Physical Date',title:'UP Police Constable PET',date:'2026-08-25',desc:'PET scheduled from 25th August.'},
{id:6,type:'Result',title:'Indian Army Agniveer Result',date:'2026-08-08',desc:'Written exam result declared.'},
{id:7,type:'New Vacancy',title:'ITBP Constable 2026',date:'2026-08-14',desc:'ITBP released notification for Constable posts.'},
{id:8,type:'New Vacancy',title:'UP Police Constable 2026',date:'2026-08-18',desc:'UPPRPB released notification for 60000+ Constable posts.'},
{id:9,type:'Application Start',title:'Delhi Police Head Constable',date:'2026-08-22',desc:'Online applications open for Ministerial posts.'},
{id:10,type:'Result',title:'BSF Tradesman Result',date:'2026-08-05',desc:'Final result for BSF Tradesman announced.'}
];

const LEADERBOARD=[
{rank:1,name:'Rahul Kumar',xp:950,avatar:'👨'},
{rank:2,name:'Aman Singh',xp:890,avatar:'👨'},
{rank:3,name:'Ravi Sharma',xp:820,avatar:'👨'},
{rank:4,name:'Priya Patel',xp:780,avatar:'👩'},
{rank:5,name:'Vikram Yadav',xp:750,avatar:'👨'},
{rank:6,name:'Sneha Gupta',xp:720,avatar:'👩'},
{rank:7,name:'Amit Verma',xp:690,avatar:'👨'},
{rank:8,name:'Neha Singh',xp:650,avatar:'👩'},
{rank:9,name:'Deepak Raj',xp:620,avatar:'👨'},
{rank:10,name:'Kavita Devi',xp:590,avatar:'👩'}
];
