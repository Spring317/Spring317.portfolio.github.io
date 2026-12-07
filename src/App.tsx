import {Layout, LayoutHeader, LayoutContent, LayoutFooter, VStack, HStack} from '@astryxdesign/core/Layout';
import {Text} from '@astryxdesign/core/Text';
import {Heading} from '@astryxdesign/core/Heading';
import {Link} from '@astryxdesign/core/Link';
import {Button} from '@astryxdesign/core/Button';
import {Grid} from '@astryxdesign/core/Grid';
import {Section} from '@astryxdesign/core/Section';
import {Divider} from '@astryxdesign/core/Divider';
import {Token} from '@astryxdesign/core/Token';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {facts, experience, projects, hobbies, contact, type Project} from './content';

const NAV = [
  {label: 'About', href: '#about'},
  {label: 'Experience', href: '#experience'},
  {label: 'Projects', href: '#projects'},
  {label: 'Hobby', href: '#hobby'},
  {label: 'Contact', href: '#contact'},
];

// Image fill as a plain inline style, as the Astryx side-gallery template does.
const photoStyle = {width: '100%', height: '100%', objectFit: 'cover' as const, borderRadius: 'var(--radius-element)'};

function Hero() {
  return (
    <Grid columns={{minWidth: 320, max: 2, repeat: 'fit'}} gap={10} align="center">
      <VStack gap={6}>
        <VStack gap={3}>
          <Text type="large" color="secondary">Dao Xuan Quy, or Spring</Text>
          <Heading level={1} type="display-1" textWrap="balance">
            Deep learning that fits on small hardware
          </Heading>
          <Text type="large" color="secondary" as="p" textWrap="pretty">
            Final-year master's student at USTH, working on speech, vision and hyperspectral images.
          </Text>
        </VStack>
        <HStack gap={3} wrap="wrap">
          <Button label="See projects" variant="primary" size="lg" href="#projects" />
          <Button label="Email me" size="lg" href={`mailto:${contact.email}`} />
        </HStack>
      </VStack>
      <AspectRatio ratio={4 / 5}>
        <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Portrait of Dao Xuan Quy" style={photoStyle} />
      </AspectRatio>
    </Grid>
  );
}

function PageSection({id, title, intro, children}: {id: string; title: string; intro?: string; children: React.ReactNode}) {
  return (
    <Section variant="transparent" padding={0} paddingBlock={10} dividers={['top']}>
      <Grid columns={{minWidth: 240, max: 2, repeat: 'fit'}} gap={8}>
        <VStack gap={2}>
          <Heading level={2} id={id}>{title}</Heading>
          {intro && <Text color="secondary" as="p" textWrap="pretty">{intro}</Text>}
        </VStack>
        <VStack gap={6}>{children}</VStack>
      </Grid>
    </Section>
  );
}

function ProjectEntry({project}: {project: Project}) {
  return (
    <VStack gap={3}>
      <VStack gap={1}>
        <Heading level={3}>{project.title}</Heading>
        <Text type="supporting" color="secondary">
          {project.dates ? `${project.context}, ${project.dates}` : project.context}
        </Text>
      </VStack>
      <Text as="p" textWrap="pretty">{project.summary}</Text>
      <HStack gap={2} wrap="wrap">
        {project.tags.map(tag => <Token key={tag} label={tag} size="sm" />)}
      </HStack>
      {project.repo && (
        <Link href={`https://github.com/${project.repo}`} isExternalLink type="code">
          {`github.com/${project.repo}`}
        </Link>
      )}
    </VStack>
  );
}

export default function App() {
  return (
    <Layout
      height="auto"
      contentWidth={1168}
      header={
        <LayoutHeader padding={0} label="Site">
          <HStack gap={6} paddingBlock={6} paddingInline={6} hAlign="between" vAlign="center" wrap="wrap">
            <Link href="#top" color="primary" weight="semibold" type="large">Spring</Link>
            <HStack gap={5} wrap="wrap" as="nav">
              {NAV.map(item => (
                <Link key={item.href} href={item.href} color="secondary">{item.label}</Link>
              ))}
            </HStack>
          </HStack>
        </LayoutHeader>
      }
      content={
        <LayoutContent role="main" padding={6} isScrollable={false}>
          <VStack gap={0} paddingInline={6}>
            <Section variant="transparent" padding={0} paddingBlockStart={6} paddingBlockEnd={10}>
              <Hero />
            </Section>

            <PageSection
              id="about"
              title="About me"
              intro="Hi visitor, welcome to the weird world of Spring. This is your captain speaking: fasten your seatbelt and scroll down through my milestones, projects and interests. Allez-y.">
              <Grid columns={{minWidth: 200, max: 2, repeat: 'fit'}} gap={5}>
                {facts.map(fact => (
                  <VStack key={fact.label} gap={1}>
                    <Text type="supporting" color="secondary">{fact.label}</Text>
                    <Text>{fact.value}</Text>
                  </VStack>
                ))}
              </Grid>
            </PageSection>

            <PageSection id="experience" title="Experience">
              {experience.map((job, i) => (
                <VStack key={job.org} gap={6}>
                  {i > 0 && <Divider />}
                  <VStack gap={2}>
                    <HStack gap={4} hAlign="between" wrap="wrap">
                      <VStack gap={1}>
                        <Heading level={3}>{job.role}</Heading>
                        <Text type="supporting" color="secondary">{`${job.org}, ${job.place}`}</Text>
                      </VStack>
                      <Text type="supporting" color="secondary" hasTabularNumbers>{job.dates}</Text>
                    </HStack>
                    <Text as="p" color="secondary" textWrap="pretty">{job.summary}</Text>
                  </VStack>
                </VStack>
              ))}
            </PageSection>

            <PageSection
              id="projects"
              title="Projects"
              intro="On-going and finished projects. Yes, I suffered a lot with each.">
              {projects.map((project, i) => (
                <VStack key={project.title} gap={6}>
                  {i > 0 && <Divider />}
                  <ProjectEntry project={project} />
                </VStack>
              ))}
            </PageSection>

            <PageSection id="hobby" title="Hobbies" intro="Glimpses of my everyday life and interests">
              <Grid columns={{minWidth: 140, max: 4, repeat: 'fill'}} gap={4}>
                {hobbies.map(hobby => <Text key={hobby} type="large">{hobby}</Text>)}
              </Grid>
            </PageSection>

            <PageSection id="contact" title="Get in touch" intro="Let's connect and collaborate">
              <HStack gap={3}>
                <Button label="Email me" variant="primary" href={`mailto:${contact.email}`} />
              </HStack>
              <Grid columns={{minWidth: 200, max: 2, repeat: 'fit'}} gap={5}>
                {[
                  {label: 'Email', value: contact.email, href: `mailto:${contact.email}`},
                  {label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/[^+\d]/g, '')}`},
                  {label: 'Location', value: contact.location},
                  ...contact.links.map(l => ({label: l.label, value: l.handle, href: l.href, isExternal: true})),
                ].map(row => (
                  <VStack key={row.label} gap={1}>
                    <Text type="supporting" color="secondary">{row.label}</Text>
                    {row.href ? (
                      <Link href={row.href} isExternalLink={'isExternal' in row} color="primary" hasUnderline>{row.value}</Link>
                    ) : (
                      <Text>{row.value}</Text>
                    )}
                  </VStack>
                ))}
              </Grid>
            </PageSection>
          </VStack>
        </LayoutContent>
      }
      footer={
        <LayoutFooter padding={0} hasDivider>
          <HStack gap={4} paddingBlock={6} paddingInline={6} hAlign="between" wrap="wrap">
            <Text type="supporting" color="secondary">Enjoying life? Me too (sometimes I don't T.T)</Text>
            <Text type="supporting" color="secondary">© 2025 Xuan Quy Dao</Text>
          </HStack>
        </LayoutFooter>
      }
    />
  );
}
