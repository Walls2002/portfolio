import React from "react";
import {
  AchievementsWrapper,
  AchievementsList,
  AchievementRow,
  AchievementDate,
  AchievementTitle,
  AchievementDescription,
} from "./AchievementsElements";

function Achievements() {
  const achievementsData = [
    {
      title: "Bachelor of Science in Information Technology, Cum Laude",
      description:
        "Graduated Cum Laude from Quezon City University – Main Campus with strong academic performance and comprehensive knowledge in software development, database management, and systems analysis.",
      date: "2024",
    },
    {
      title: "Full Stack Developer at Apollo Software Corp.",
      description:
        "Successfully developed and maintained comprehensive 7-Eleven POS enhancements, improving operational efficiency and customer satisfaction.",
      date: "2024–2026",
    },
    {
      title: "Launched the Collings Buyer Portal, CRM & AI-SEO platform",
      description:
        "Shipped an integrated buyer portal and agent CRM for an Australian real estate agency, and started an AI platform that writes, publishes and optimises its web content around the clock.",
      date: "2026",
    },
  ];

  return (
    <AchievementsWrapper id="achievements">
      <div className="Container">
        <h2 className="SectionTitle">Achievements &amp; Milestones</h2>
        <AchievementsList>
          {achievementsData.map((achievement) => (
            <AchievementRow key={achievement.title}>
              <AchievementDate>{achievement.date}</AchievementDate>
              <div>
                <AchievementTitle>{achievement.title}</AchievementTitle>
                <AchievementDescription>
                  {achievement.description}
                </AchievementDescription>
              </div>
            </AchievementRow>
          ))}
        </AchievementsList>
      </div>
    </AchievementsWrapper>
  );
}

export default Achievements;
