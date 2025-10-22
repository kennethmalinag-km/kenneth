const testimonials = [
    {
        name: "Lee",
        role: "Business Owner",
        content: "A programmer and business owner experienced a system crash after a bad update, leaving them stumped. Lee's Computers quickly diagnosed the problem as a corrupted driver and restored the system. The owner was impressed, as Lee's expertise saved them hours of troubleshooting and potential data loss.",
        image: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
        name: "Lutter",
        role: "Estate Agent",
        content: "A real estate agent emphasizes the importance of security for their business. Luther's Computers provided a comprehensive solution by installing effective firewalls and antivirus software. They also trained the staff on cybersecurity best practices, leading to increased confidence in protecting customer data.",
        image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
        name: "Kenesu marinagu",
        role: "Medical Student",
        content: "A medical student faced a critical laptop failure just before exams, causing significant stress. Kenneth's Computers efficiently resolved the hardware issue and recovered all essential notes and study materials. The student expressed immense gratitude, emphasizing that Kenneth's Computers went above and beyond, effectively saving their academic life.",
        image: "https://randomuser.me/api/portraits/men/3.jpg",
    },
    {
        name: "Christian wolff",
        role: "Accountant",
        content: "An accountant who owns a small boutique struggled with managing online sales. Kenneth's Computers created a user-friendly e-commerce website that showcased her products perfectly. The website also included secure payment processing and training, leading to a significant increase in online sales and overall satisfaction.",
        image: "https://randomuser.me/api/portraits/men/4.jpg",
    },
    {
        name: "Sir nethie",
        role: "Teacher",
        content: "Kenneth's Computers helped a teacher with limited tech skills create engaging online lessons. They provided software selection, training, and a secure platform, making online teaching more enjoyable.",
        image: "https://randomuser.me/api/portraits/men/5.jpg",
    },

];

const createTestimonialsCard = (testimonial) => {
    return `
        <div class="cardh">
            <div class="profile">
                <img src="${testimonial.image}" alt="${testimonial.name}">
                <div>
                    <div class="name">${testimonial.name}</div>
                    <div class="role">${testimonial.role}</div>
                </div>
            </div>
            <div class="content">${testimonial.content}</div>
        </div>
    `;
}; 

const populateColumn = (columnId) => {
    const column = document.getElementById(columnId);

    [...testimonials, ...testimonials].forEach(testimonial => {
        column.innerHTML += createTestimonialsCard(testimonial);
    });
};

testimonials.sort(() => Math.random() - 0.5);
populateColumn("column1");
testimonials.sort(() => Math.random() - 0.5);
populateColumn("column2");
testimonials.sort(() => Math.random() - 0.5);
populateColumn("column3"); 