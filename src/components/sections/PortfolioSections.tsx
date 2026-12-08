import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { achievements } from "@/data/achievements";
import { certificates } from "@/data/certificates";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import styles from "./PortfolioSections.module.scss";

export function AboutSection() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <Container>
        <div className={styles.aboutLayout}>
          <SectionHeading
            eyebrow="01 / ABOUT"
            title="Curiosity, shaped into useful software."
            id="about-title"
          />
          <div className={styles.aboutCopy}>
            <p className={styles.aboutLead}>{profile.aboutLead}</p>
            <p>{profile.aboutBody}</p>
            <div className={styles.focusLine}>
              <span className={styles.monoLabel}>CURRENT FOCUS</span>
              <span>AI / ML · Generative AI · Software Engineering</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function EducationSection() {
  return (
    <section
      className={`${styles.section} ${styles.surfaceSection}`}
      id="education"
      aria-labelledby="education-title"
    >
      <Container>
        <SectionHeading
          eyebrow="02 / EDUCATION"
          title="Learning by building a foundation."
          description="An academic path from school studies to artificial intelligence and machine learning."
          id="education-title"
        />
        <ol className={styles.educationList}>
          {education.map((record, index) => (
            <li className={styles.educationItem} key={record.institution}>
              <span className={styles.recordIndex}>
                0{index + 1}
              </span>
              <div className={styles.recordMain}>
                <h3>{record.qualification}</h3>
                <p>{record.institution}</p>
              </div>
              <span className={styles.recordPeriod}>{record.period}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function ProjectArtwork({
  label,
  index,
}: {
  label: string;
  index: string;
}) {
  return (
    <div className={styles.projectArtwork} aria-hidden="true">
      <div className={styles.artworkTop}>
        <span>PROJECT VISUAL</span>
        <span>{index}</span>
      </div>
      <div className={styles.artworkCore}>
        <span className={styles.artworkRule} />
        <p>{label}</p>
        <span className={styles.artworkRule} />
      </div>
      <span className={styles.artworkOrb} />
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const projectNumber = String(index + 1).padStart(2, "0");

  return (
    <article
      className={
        project.featured
          ? `${styles.projectCard} ${styles.featuredProject}`
          : styles.projectCard
      }
    >
      {project.image ? (
        <Image
          className={styles.projectImage}
          src={project.image.src}
          alt={project.image.alt}
          width={project.image.width}
          height={project.image.height}
          unoptimized
        />
      ) : (
        <ProjectArtwork label={project.visualLabel} index={projectNumber} />
      )}
      <div className={styles.projectContent}>
        <div className={styles.projectMeta}>
          {project.featured ? (
            <Badge variant="accent">FEATURED PROJECT</Badge>
          ) : (
            <span className={styles.monoLabel}>{project.category}</span>
          )}
          <span className={styles.projectNumber}>/{projectNumber}</span>
        </div>
        <p className={styles.projectCategory}>{project.category}</p>
        <h3>{project.title}</h3>
        {project.fullTitle ? (
          <p className={styles.projectFullTitle}>{project.fullTitle}</p>
        ) : null}
        <p className={styles.projectDescription}>{project.description}</p>

        {project.outcomes ? (
          <>
            <p className={styles.outcomesHeading}>EVALUATED RESULTS</p>
            <ul className={styles.outcomes}>
              {project.outcomes.map((outcome) => (
                <li key={outcome.label}>
                  <strong>{outcome.value}</strong>
                  <span>{outcome.label}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <ul className={styles.technologyList} aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        {project.links.length > 0 ? (
          <div className={styles.projectLinks}>
            {project.links.map((link) => (
              <TextLink
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </TextLink>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const featuredProject = projects.find((project) => project.featured);
  const supportingProjects = projects.filter((project) => !project.featured);

  return (
    <section className={styles.section} id="projects" aria-labelledby="projects-title">
      <Container>
        <SectionHeading
          eyebrow="03 / SELECTED WORK"
          title="Projects built around real problems."
          description="A selection of AI, software, and product experiments."
          id="projects-title"
        />
        {featuredProject ? (
          <ProjectCard
            project={featuredProject}
            index={projects.indexOf(featuredProject)}
          />
        ) : null}
        <div className={styles.projectGrid}>
          {supportingProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={projects.indexOf(project)}
            />
          ))}
        </div>
        <p className={styles.visualNote}>
          Project visuals are typographic summaries, not application screenshots.
        </p>
      </Container>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section
      className={`${styles.section} ${styles.surfaceSection}`}
      id="skills"
      aria-labelledby="skills-title"
    >
      <Container>
        <SectionHeading
          eyebrow="04 / TOOLKIT"
          title="Tools for thinking and making."
          description="Grouped by the kinds of problems they help me work on."
          id="skills-title"
        />
        <div className={styles.skillGrid}>
          {skillGroups.map((group, index) => (
            <article className={styles.skillGroup} key={group.category}>
              <p className={styles.monoLabel}>0{index + 1}</p>
              <h3>{group.category}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section
      className={styles.section}
      id="experience"
      aria-labelledby="experience-title"
    >
      <Container>
        <SectionHeading
          eyebrow="05 / EXPERIENCE"
          title="Experience and responsibility."
          description="Internship and department leadership roles."
          id="experience-title"
        />
        <ol className={styles.experienceList}>
          {experience.map((record) => (
            <li
              className={styles.experienceItem}
              key={`${record.role}-${record.organization}`}
            >
              <span className={styles.experienceKind}>{record.kind}</span>
              <div className={styles.recordMain}>
                <h3>{record.role}</h3>
                <p>{record.organization}</p>
              </div>
              {record.period ? (
                <span className={styles.recordPeriod}>{record.period}</span>
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function AchievementsSection() {
  return (
    <section
      className={`${styles.section} ${styles.surfaceSection}`}
      id="achievements"
      aria-labelledby="achievements-title"
    >
      <Container>
        <div className={styles.achievementLayout}>
          <SectionHeading
            eyebrow="06 / LEADERSHIP"
            title="Contributing beyond the classroom."
            id="achievements-title"
          />
          <div className={styles.achievementList}>
            {achievements.map((achievement) => (
              <article
                className={styles.achievement}
                key={`${achievement.title}-${achievement.organization}`}
              >
                <span className={styles.achievementMarker} aria-hidden="true">
                  +
                </span>
                <div>
                  <p className={styles.monoLabel}>LEADERSHIP</p>
                  <h3>{achievement.title}</h3>
                  <p className={styles.achievementOrg}>
                    {achievement.organization}
                  </p>
                  <p className={styles.achievementDescription}>
                    {achievement.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function CertificatesSection() {
  return (
    <section
      className={styles.section}
      id="certificates"
      aria-labelledby="certificates-title"
    >
      <Container>
        <SectionHeading
          eyebrow="07 / CERTIFICATES"
          title="Learning, documented."
          id="certificates-title"
        />
        {certificates.length > 0 ? (
          <div className={styles.certificateGrid}>
            {certificates.map((certificate) => (
              <article className={styles.certificate} key={certificate.title}>
                {certificate.image ? (
                  <Image
                    className={styles.certificateImage}
                    src={certificate.image.src}
                    alt={certificate.image.alt}
                    width={certificate.image.width}
                    height={certificate.image.height}
                    unoptimized
                  />
                ) : null}
                <h3>{certificate.title}</h3>
                <p>{certificate.issuer}</p>
                {certificate.issueDate ? <p>{certificate.issueDate}</p> : null}
                {certificate.verificationUrl ? (
                  <TextLink
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Verify certificate <span aria-hidden="true">↗</span>
                  </TextLink>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <p className={styles.emptyState}>
            Certificate details and verified assets will be added when available.
          </p>
        )}
      </Container>
    </section>
  );
}

export function ContactSection() {
  return (
    <section
      className={`${styles.section} ${styles.contactSection}`}
      id="contact"
      aria-labelledby="contact-title"
    >
      <Container>
        <div className={styles.contactPanel}>
          <div>
            <SectionHeading
              eyebrow="08 / CONTACT"
              title="Good work starts with a conversation."
              description="For collaboration, thoughtful ideas, or opportunities in AI and software, find me here."
              id="contact-title"
            />
          </div>
          <div className={styles.contactLinks}>
            {profile.socialLinks.map((link) => (
              <TextLink
                className={styles.contactLink}
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <strong>{link.label}</strong>
                  <small>{link.handle}</small>
                </span>
                <span aria-hidden="true">↗</span>
              </TextLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
