import blog1 from "./blog1.jpg";
import blog2 from "./blog2.jpg";
import blog3 from "./blog3.jpg";
import blog4 from "./blog4.jpg";
import blog5 from "./blog5.jpg";
import blog6 from "./blog6.jpg";
import blog7 from "./blog7.jpg";
import blog8 from "./blog8.jpg";
import blog9 from "./blog9.jpg";
import blog10 from "./blog10.jpg";
import logo from "./logo.png";
import logo_light from "./logo_light.png";
import add_icon from "./add_icon.png";
import arrow from "./arrow.png";
import bin_icon from "./bin_icon.png";
import blog_icon from "./blog_icon.png";
import comment_icon from "./comment_icon.png";
import cross_icon from "./cross_icon.png";
import dashboard_icon_1 from "./dashboard_icon_1.png";
import dashboard_icon_2 from "./dashboard_icon_2.png";
import dashboard_icon_3 from "./dashboard_icon_3.png";
import dashboard_icon_4 from "./dashboard_icon_4.png";
import email_icon from "./email_icon.png";
import facebook from "./facebook.png";
import googleplus from "./googleplus.png";
import gradientBackground from "./gradientBackground.png";
import home_icon from "./home_icon.png";
import list_icon from "./list_icon.png";
import star_icon from "./star_icon.png";
import tick_icon from "./tick_icon.png";
import twitter from "./twitter.png";
import upload_area from "./upload_area.png";
import user_icon from "./user_icon.png";

const assets = {
  blog1,
  blog2,
  blog3,
  blog4,
  blog5,
  blog6,
  blog7,
  blog8,
  blog9,
  blog10,
  logo,
  logo_light,
  add_icon,
  arrow,
  bin_icon,
  blog_icon,
  comment_icon,
  cross_icon,
  dashboard_icon_1,
  dashboard_icon_2,
  dashboard_icon_3,
  dashboard_icon_4,
  email_icon,
  facebook,
  googleplus,
  gradientBackground,
  home_icon,
  list_icon,
  star_icon,
  tick_icon,
  twitter,
  upload_area,
  user_icon,
};

export const blogCategories = [
  "All",
  "Technology",
  "Startup",
  "Lifestyle",
  "Finance",
];

export const blog_data = [
  {
    id: 1,
    title: "The Future of Artificial Intelligence",
    subTitle: "Exploring AI's Impact on Daily Life",
    description:
      "<h1>The Evolution of AI</h1><p>Artificial Intelligence has come a long way from its inception in the mid-20th century. What started as a concept in science fiction has now become an integral part of our daily lives, influencing everything from the way we communicate to how we make decisions.</p><h2>Current Applications</h2><p>In healthcare, AI is revolutionizing diagnostics and treatment plans. Machine learning algorithms can analyze medical images with unprecedented accuracy, often detecting conditions earlier than human doctors. In finance, AI-powered systems detect fraudulent transactions in real-time, saving billions annually.</p><h2>Ethical Considerations</h2><p>As AI becomes more sophisticated, ethical questions arise. Issues like data privacy, algorithmic bias, and job displacement need careful consideration. Developers and policymakers must work together to ensure AI benefits society as a whole.</p><h2>The Road Ahead</h2><p>The future of AI holds immense promise. From autonomous vehicles to personalized education, AI will continue to transform industries. However, responsible development and regulation will be crucial to harness its full potential while mitigating risks.</p><p>Embracing AI requires a balance of innovation and caution. As we stand on the brink of this technological revolution, understanding its implications will be key to shaping a positive future.</p>",
    category: "Technology",
    image: blog1,
    createdAt: "2023-10-01T10:00:00Z",
    updatedAt: "2023-10-05T14:30:00Z",
    isPublished: true,
  },
  {
    id: 2,
    title: "Building a Successful Startup",
    subTitle: "Lessons from Entrepreneurs",
    description:
      "<h1>The Startup Journey</h1><p>Starting a business is one of the most challenging yet rewarding endeavors. Many entrepreneurs dream of building something from scratch, but the reality involves overcoming numerous obstacles and making tough decisions along the way.</p><h2>Key Strategies for Success</h2><p>Successful startups often begin with a clear vision and a problem worth solving. Conducting thorough market research helps identify gaps and opportunities. Building a strong team with complementary skills is equally important.</p><h2>Funding and Growth</h2><p>Securing funding can make or break a startup. From bootstrapping to venture capital, each option has its pros and cons. Scaling requires careful planning, often involving product-market fit and customer acquisition strategies.</p><h2>Learning from Failures</h2><p>Not every startup succeeds, but failures provide valuable lessons. Pivoting when necessary and maintaining resilience are crucial traits for entrepreneurs. Learning from both successes and setbacks builds the foundation for long-term growth.</p><p>Building a successful startup is a marathon, not a sprint. Patience, persistence, and adaptability are key ingredients in the recipe for entrepreneurial success.</p>",
    category: "Startup",
    image: blog2,
    createdAt: "2023-09-15T09:00:00Z",
    updatedAt: "2023-09-20T11:15:00Z",
    isPublished: true,
  },
  {
    id: 3,
    title: "Healthy Living in the Modern World",
    subTitle: "Balancing Work and Wellness",
    description:
      "<h1>The Importance of Wellness</h1><p>In our fast-paced modern society, maintaining a healthy lifestyle has become more challenging than ever. The demands of work, technology, and urban living often take precedence over personal well-being, leading to various health issues.</p><h2>Nutrition Essentials</h2><p>A balanced diet forms the foundation of good health. Incorporating a variety of fruits, vegetables, lean proteins, and whole grains provides essential nutrients. Mindful eating and portion control can prevent overeating and promote better digestion.</p><h2>Physical Activity</h2><p>Regular exercise is crucial for both physical and mental health. Finding enjoyable activities, whether it's walking, yoga, or team sports, helps maintain consistency. Even short daily workouts can significantly improve cardiovascular health and reduce stress.</p><h2>Mental Health Matters</h2><p>Mental wellness is equally important. Practices like meditation, adequate sleep, and stress management techniques help maintain emotional balance. Building strong social connections and pursuing hobbies contribute to overall life satisfaction.</p><h2>Sustainable Habits</h2><p>Creating sustainable health habits requires gradual changes rather than drastic overhauls. Tracking progress and celebrating small victories can motivate long-term commitment to a healthier lifestyle.</p><p>Remember, health is wealth. Investing time in self-care today pays dividends in the form of energy, productivity, and longevity tomorrow.</p>",
    category: "Lifestyle",
    image: blog3,
    createdAt: "2023-08-20T08:30:00Z",
    updatedAt: "2023-08-25T16:45:00Z",
    isPublished: false,
  },
  {
    id: 4,
    title: "Investing in Cryptocurrency",
    subTitle: "Risks and Rewards",
    description:
      "<h1>The Crypto Revolution</h1><p>Cryptocurrency has emerged as a disruptive force in the financial world, offering both unprecedented opportunities and significant risks. Understanding this complex asset class is essential for anyone considering crypto investment.</p><h2>Understanding the Basics</h2><p>Cryptocurrencies operate on blockchain technology, providing decentralized and secure transactions. Bitcoin, the first and most well-known, paved the way for thousands of alternative coins, each with unique features and use cases.</p><h2>Investment Strategies</h2><p>Successful crypto investing requires a well-thought-out strategy. Dollar-cost averaging helps mitigate volatility, while diversification across different cryptocurrencies spreads risk. Staying informed about market trends and technological developments is crucial.</p><h2>Risk Management</h2><p>The crypto market is highly volatile, with prices fluctuating dramatically. Security concerns, regulatory changes, and market manipulation are ongoing risks. Using secure wallets and reputable exchanges minimizes potential losses.</p><h2>Long-Term Potential</h2><p>Despite short-term volatility, many believe cryptocurrencies have strong long-term potential. Institutional adoption and technological advancements continue to drive mainstream acceptance and value growth.</p><p>Investing in crypto requires education, caution, and a long-term perspective. While the rewards can be substantial, so too are the risks involved.</p>",
    category: "Finance",
    image: blog4,
    createdAt: "2023-07-10T12:00:00Z",
    updatedAt: "2023-07-15T13:20:00Z",
    isPublished: true,
  },
  {
    id: 5,
    title: "Advancements in Quantum Computing",
    subTitle: "Breaking the Limits of Classical Computers",
    description:
      "<h1>The Quantum Leap</h1><p>Quantum computing represents a paradigm shift in computational power, promising to solve problems that are currently intractable for classical computers. This emerging technology could revolutionize fields from drug discovery to climate modeling.</p><h2>How Quantum Computing Works</h2><p>Unlike classical bits, quantum bits (qubits) can exist in multiple states simultaneously, enabling parallel processing on an unprecedented scale. Quantum entanglement and superposition are key principles that give quantum computers their extraordinary capabilities.</p><h2>Current State of Technology</h2><p>While still in its infancy, quantum computing has made significant strides. Companies like IBM and Google have developed quantum processors with increasing qubit counts. Error correction and scalability remain major challenges.</p><h2>Potential Applications</h2><p>Quantum computers could accelerate drug discovery by simulating molecular interactions. In finance, they might optimize complex portfolios. Climate scientists could model weather patterns with greater accuracy, aiding in environmental predictions.</p><h2>Challenges and Future Outlook</h2><p>Building stable quantum systems requires extreme conditions, like near-absolute zero temperatures. Overcoming decoherence and developing quantum algorithms are ongoing research areas. The timeline for practical quantum supremacy remains uncertain.</p><p>As quantum technology matures, it will undoubtedly reshape our understanding of computation and unlock new possibilities across various domains.</p>",
    category: "Technology",
    image: blog5,
    createdAt: "2023-06-05T14:00:00Z",
    updatedAt: "2023-06-10T15:30:00Z",
    isPublished: true,
  },
  {
    id: 6,
    title: "Scaling Your Business Online",
    subTitle: "Digital Strategies for Growth",
    description:
      "<h1>The Digital Transformation</h1><p>In today's interconnected world, scaling a business online is no longer optional—it's essential. The digital landscape offers unprecedented opportunities for growth, but requires strategic planning and execution to succeed.</p><h2>E-commerce Platforms</h2><p>Choosing the right e-commerce platform is crucial for online success. Options range from user-friendly solutions like Shopify to customizable platforms like WooCommerce. Each has its strengths in terms of scalability, customization, and cost.</p><h2>Digital Marketing Strategies</h2><p>Effective online marketing combines SEO, social media, and content marketing. Building a strong online presence through targeted campaigns and valuable content helps attract and retain customers in a crowded digital marketplace.</p><h2>Data-Driven Decision Making</h2><p>Leveraging analytics tools provides insights into customer behavior and market trends. A/B testing, conversion rate optimization, and customer segmentation enable data-driven growth strategies that maximize ROI.</p><h2>Customer Experience</h2><p>Exceptional online customer service builds loyalty and drives repeat business. Implementing chatbots, personalized recommendations, and seamless checkout processes enhances the overall user experience.</p><h2>Scaling Challenges</h2><p>As businesses grow online, challenges like inventory management, logistics, and cybersecurity become more complex. Investing in robust systems and processes ensures sustainable scaling without compromising quality.</p><p>Successful online scaling requires a holistic approach, combining technology, marketing, and customer-centric strategies for long-term success.</p>",
    category: "Startup",
    image: blog6,
    createdAt: "2023-05-12T10:30:00Z",
    updatedAt: "2023-05-18T12:45:00Z",
    isPublished: false,
  },
  {
    id: 7,
    title: "Mindful Living Practices",
    subTitle: "Cultivating Inner Peace",
    description:
      "<h1>The Power of Mindfulness</h1><p>In our hectic modern lives, mindfulness offers a pathway to inner peace and clarity. This ancient practice, adapted for contemporary needs, helps individuals navigate stress and find meaning in everyday experiences.</p><h2>Understanding Mindfulness</h2><p>Mindfulness involves paying attention to the present moment without judgment. Through meditation and mindful awareness, individuals can cultivate a deeper connection with themselves and their surroundings.</p><h2>Techniques for Daily Practice</h2><p>Simple techniques like focused breathing, body scans, and mindful walking can be incorporated into daily routines. Apps and guided meditations make these practices accessible to beginners and experienced practitioners alike.</p><h2>Mental Health Benefits</h2><p>Regular mindfulness practice has been shown to reduce anxiety, depression, and stress. It improves emotional regulation, enhances focus, and promotes overall psychological well-being.</p><h2>Mindfulness in Relationships</h2><p>Applying mindfulness to interpersonal interactions fosters better communication and empathy. Mindful listening and compassionate responses strengthen relationships and build stronger connections.</p><h2>Overcoming Challenges</h2><p>Establishing a consistent mindfulness routine can be challenging in busy schedules. Starting small and being patient with oneself are key to building sustainable habits.</p><p>Mindfulness is not about achieving perfection, but about cultivating awareness and compassion in every moment of life.</p>",
    category: "Lifestyle",
    image: blog7,
    createdAt: "2023-04-08T07:00:00Z",
    updatedAt: "2023-04-12T09:15:00Z",
    isPublished: true,
  },
  {
    id: 8,
    title: "Sustainable Investing Trends",
    subTitle: "Building a Greener Portfolio",
    description:
      "<h1>The Rise of ESG Investing</h1><p>Environmental, Social, and Governance (ESG) investing has gained significant momentum as investors increasingly prioritize sustainability. This approach aligns financial goals with positive societal and environmental impact.</p><h2>What is ESG Investing?</h2><p>ESG criteria evaluate companies based on their environmental responsibility, social impact, and governance practices. Investors use these metrics to identify businesses that contribute positively to society while maintaining strong financial performance.</p><h2>Market Trends</h2><p>The ESG investment market has grown exponentially, with trillions of dollars now invested in sustainable funds. Institutional investors and retail traders alike are recognizing the long-term value of responsible investing.</p><h2>Performance and Returns</h2><p>Contrary to myths, ESG investments often outperform traditional portfolios. Companies with strong ESG practices tend to be more resilient, innovative, and better positioned for future growth.</p><h2>Implementation Strategies</h2><p>Building an ESG portfolio involves researching companies' sustainability reports and using ESG-focused ETFs. Tools like impact investing platforms help investors align their portfolios with personal values.</p><h2>Future Outlook</h2><p>As climate change and social issues intensify, ESG investing will become increasingly important. Regulatory changes and consumer preferences will continue to drive the growth of sustainable finance.</p><p>Sustainable investing represents a powerful way to create positive change while building wealth for the future.</p>",
    category: "Finance",
    image: blog8,
    createdAt: "2023-03-22T11:00:00Z",
    updatedAt: "2023-03-27T13:30:00Z",
    isPublished: true,
  },
  {
    id: 9,
    title: "The Rise of 5G Technology",
    subTitle: "Connecting the World Faster",
    description:
      "<h1>The 5G Revolution</h1><p>5G technology marks a significant leap forward in wireless communication, promising faster speeds, lower latency, and greater connectivity. This next-generation network is set to transform industries and daily life.</p><h2>Technical Advancements</h2><p>5G operates on higher frequency bands, enabling data transfer speeds up to 100 times faster than 4G. Its low latency supports real-time applications, while increased capacity accommodates more connected devices.</p><h2>Applications Across Industries</h2><p>In healthcare, 5G enables remote surgery and telemedicine. Manufacturing benefits from smart factories and predictive maintenance. Autonomous vehicles rely on 5G for instant communication and coordination.</p><h2>IoT and Smart Cities</h2><p>The Internet of Things (IoT) will flourish with 5G's capabilities. Smart cities can implement advanced traffic management, environmental monitoring, and energy-efficient infrastructure through interconnected devices.</p><h2>Challenges and Deployment</h2><p>Building 5G infrastructure requires significant investment and faces challenges like signal interference and security concerns. Global rollout varies by region, with some areas still transitioning from 4G.</p><h2>Future Implications</h2><p>5G will enable innovations like augmented reality, virtual reality, and edge computing. As adoption grows, it will create new business opportunities and reshape how we interact with technology.</p><p>The 5G era promises to connect our world in ways previously unimaginable, driving innovation and connectivity to new heights.</p>",
    category: "Technology",
    image: blog9,
    createdAt: "2023-02-14T13:00:00Z",
    updatedAt: "2023-02-19T14:45:00Z",
    isPublished: false,
  },
  {
    id: 10,
    title: "Work-Life Balance for Entrepreneurs",
    subTitle: "Thriving Without Burnout",
    description:
      "<h1>The Entrepreneurial Balancing Act</h1><p>Entrepreneurship often blurs the lines between work and personal life, making balance a critical yet challenging goal. Successful business owners must prioritize well-being to sustain long-term growth and creativity.</p><h2>Recognizing the Signs</h2><p>Burnout manifests as chronic stress, fatigue, and decreased productivity. Entrepreneurs must learn to identify these warning signs early and take proactive steps to address them before they impact business performance.</p><h2>Time Management Strategies</h2><p>Effective time blocking and prioritization help entrepreneurs allocate time for work, family, and self-care. Tools like calendars and productivity apps can enforce boundaries between professional and personal commitments.</p><h2>Setting Boundaries</h2><p>Establishing clear work hours and communication expectations prevents constant availability. Learning to delegate tasks and say no to non-essential commitments frees up mental space for strategic thinking.</p><h2>Personal Well-being</h2><p>Regular exercise, adequate sleep, and hobbies are essential for maintaining energy and creativity. Building a support network of mentors and peers provides emotional resilience during challenging times.</p><h2>Sustainable Growth</h2><p>Viewing work-life balance as an investment in business success leads to better decision-making and innovation. Entrepreneurs who prioritize balance often build more enduring and profitable ventures.</p><p>Achieving work-life balance is an ongoing journey that requires intentional effort, but the rewards of sustained health and happiness are invaluable.</p>",
    category: "Startup",
    image: blog10,
    createdAt: "2023-01-30T08:00:00Z",
    updatedAt: "2023-02-03T10:20:00Z",
    isPublished: true,
  },
];

export const comments_data = [
  {
    _id: "comment1",
    blog: 1,
    name: "John Doe",
    content: "Great article on AI! Really insightful.",
    isApproved: true,
    createdAt: "2023-10-02T10:00:00Z",
    updatedAt: "2023-10-02T10:00:00Z",
    __v: 0,
  },
  {
    _id: "comment2",
    blog: 2,
    name: "Jane Smith",
    content: "Thanks for sharing these startup lessons.",
    isApproved: true,
    createdAt: "2023-09-16T09:00:00Z",
    updatedAt: "2023-09-16T09:00:00Z",
    __v: 0,
  },
  {
    _id: "comment3",
    blog: 3,
    name: "Alice Johnson",
    content: "Healthy living tips are always helpful!",
    isApproved: false,
    createdAt: "2023-08-21T08:30:00Z",
    updatedAt: "2023-08-21T08:30:00Z",
    __v: 0,
  },
  {
    _id: "comment4",
    blog: 4,
    name: "Bob Wilson",
    content: "Crypto investing is risky but exciting.",
    isApproved: true,
    createdAt: "2023-07-11T12:00:00Z",
    updatedAt: "2023-07-11T12:00:00Z",
    __v: 0,
  },
];

export const dashboard_data = {
  blogs: 10,
  comments: 5,
  drafts: 0,
  recentBlogs: blog_data.slice(0, 5),
};

export const footer_data = [
  {
    title: "Quick Links",
    links: ["Home", "Best Sellers", "Offers & Deals", "Contact Us", "FAQs"],
  },

  {
    title: "Need Help?",
    links: [
      "Delivery Information",
      "Return & Refund Policy",
      "Payment Methods",
      "Tracks your Order",
      "Contact Us",
    ],
  },

  {
    title: "Follow Us",
    links: ["Instagram", "Twitter", "Facebook", "YoouTube"],
  },
];

export default assets;
