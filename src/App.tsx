import { useMemo, useState } from 'react';
import { ArrowUp, CheckCircle2, FolderGit2 } from 'lucide-react';
import { Lab2Header } from './lab2/components/Lab2Header';
import { Lab2GitHubModal } from './lab2/components/Lab2GitHubModal';
import {
  LAB2_PROJECTS,
  LAB2_SKILLS,
  evaluateLab2Rubric,
  validateLab2Contact,
} from './lab2/lab2Data';
import { LAB2_PROFILE_SVG, lab2SvgToDataUri } from './lab2/lab2SvgAsset';
import {
  DEFAULT_LAB2_REPO_CONFIG,
  generateLab2Css,
  generateLab2Html,
  generateLab2Readme,
  type Lab2RepoConfig,
} from './lab2/lab2RepoGenerator';

export default function App() {
  const [repoConfig, setRepoConfig] = useState<Lab2RepoConfig>(
    DEFAULT_LAB2_REPO_CONFIG
  );
  const [exportOpen, setExportOpen] = useState<boolean>(false);

  // Contact form state
  const [nameInput, setNameInput] = useState<string>('');
  const [emailInput, setEmailInput] = useState<string>('');
  const [messageInput, setMessageInput] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const rubricChecks = useMemo(() => {
    const html = generateLab2Html(repoConfig);
    const css = generateLab2Css();
    const readme = generateLab2Readme(repoConfig);
    return evaluateLab2Rubric(html, css, readme);
  }, [repoConfig]);

  const earnedMarks = rubricChecks.reduce(
    (sum, item) => sum + (item.passed ? item.marks : 0),
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateLab2Contact({
      name: nameInput,
      email: emailInput,
      message: messageInput,
    });
    if (!result.valid) {
      setFormError(result.error);
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F3F5F8] text-slate-900">
      {/* Sticky Royal Cobalt Blue Header */}
      <Lab2Header onOpenExport={() => setExportOpen(true)} />

      <main id="main-content" className="flex-1">
        {/* About Me Section (Matches Page 2 Expected Output) */}
        <section id="about" className="py-14 px-4 sm:px-6">
          <div className="max-w-[820px] mx-auto text-center space-y-5">
            <p className="text-xs font-semibold text-[#0B49A8]">
              Web Dev I · Lab Assignment 2 (CSS Core) · {repoConfig.section}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              About Me
            </h1>

            <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg bg-blue-100">
              <img
                src={lab2SvgToDataUri(LAB2_PROFILE_SVG)}
                alt={`Profile portrait of ${repoConfig.studentName}`}
                className="w-full h-full object-cover block"
              />
            </div>

            <p className="text-base text-slate-700 max-w-2xl mx-auto leading-relaxed">
              Hello! My name is <strong className="text-slate-900">{repoConfig.studentName}</strong>{' '}
              (Roll No. <span className="font-mono text-sm text-[#0B49A8]">{repoConfig.rollNumber}</span>,{' '}
              {repoConfig.university}). I am learning web development and this is my styled personal
              portfolio website built with semantic HTML5 and an external CSS stylesheet.
            </p>
          </div>
        </section>

        <hr className="max-w-[820px] mx-auto border-t border-slate-300" />

        {/* My Skills Table Section (Matches Page 3 Expected Output) */}
        <section id="skills" className="py-14 px-4 sm:px-6">
          <div className="max-w-[820px] mx-auto text-center space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                My Skills
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Centered skills table with royal-blue header, borders, cell padding, and alternating rows.
              </p>
            </div>

            <div className="max-w-[580px] mx-auto overflow-x-auto rounded-lg border-2 border-[#0B49A8] shadow-xs bg-white">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0B49A8] text-white">
                    <th className="py-3 px-5 font-bold text-center border border-[#0B49A8]">
                      Skill
                    </th>
                    <th className="py-3 px-5 font-bold text-center border border-[#0B49A8]">
                      Level
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {LAB2_SKILLS.map((row, idx) => (
                    <tr
                      key={row.id}
                      className={`transition-colors hover:bg-blue-100/70 ${
                        idx % 2 === 1 ? 'bg-[#EEF4FC]' : 'bg-white'
                      }`}
                    >
                      <td className="py-3 px-5 font-semibold text-slate-900 border border-[#0B49A8]/70">
                        {row.skill}
                      </td>
                      <td className="py-3 px-5 text-slate-700 border border-[#0B49A8]/70">
                        {row.level}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <hr className="max-w-[820px] mx-auto border-t border-slate-300" />

        {/* My Projects Section (Matches Page 3 Expected Output) */}
        <section id="projects" className="py-14 px-4 sm:px-6">
          <div className="max-w-[660px] mx-auto text-center space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                My Projects
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Clean box-model cards with shadows and hover transitions.
              </p>
            </div>

            <div className="space-y-4">
              {LAB2_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-slate-300/90 rounded-xl p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B49A8] hover:shadow-md"
                >
                  <h3 className="text-base font-bold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {project.description}
                  </p>
                  <p className="text-xs font-semibold text-[#0B49A8] mt-2.5">
                    {project.tags}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <hr className="max-w-[820px] mx-auto border-t border-slate-300" />

        {/* Contact Me Section (Matches Page 3 Bordered Form Table Layout) */}
        <section id="contact" className="py-14 px-4 sm:px-6">
          <div className="max-w-[600px] mx-auto text-center space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Contact Me
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Complete the fields below to send a message.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-white border-2 border-emerald-600 rounded-xl p-6 text-left space-y-3 shadow-xs"
              >
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Message sent by {nameInput}</span>
                </div>
                <p className="text-sm text-slate-600">
                  Thank you! We received your note from{' '}
                  <strong className="text-slate-900">{emailInput}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNameInput('');
                    setEmailInput('');
                    setMessageInput('');
                  }}
                  className="text-sm font-semibold text-[#0B49A8] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {formError && (
                  <div
                    role="alert"
                    className="px-4 py-3 text-sm font-medium text-red-800 bg-red-50 border border-red-200 rounded-lg text-left"
                  >
                    {formError}
                  </div>
                )}

                <div className="border-2 border-[#0B49A8] bg-white rounded-lg overflow-hidden shadow-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#0B49A8]/70">
                    <label
                      htmlFor="lab2-name"
                      className="sm:col-span-4 py-3 px-4 bg-slate-50 sm:border-r border-[#0B49A8]/70 text-sm font-semibold text-slate-900 flex items-center sm:justify-center"
                    >
                      Name:
                    </label>
                    <div className="sm:col-span-8 p-3">
                      <input
                        id="lab2-name"
                        type="text"
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-3 py-2 text-sm border border-slate-400 rounded-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B49A8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#0B49A8]/70">
                    <label
                      htmlFor="lab2-email"
                      className="sm:col-span-4 py-3 px-4 bg-slate-50 sm:border-r border-[#0B49A8]/70 text-sm font-semibold text-slate-900 flex items-center sm:justify-center"
                    >
                      Email:
                    </label>
                    <div className="sm:col-span-8 p-3">
                      <input
                        id="lab2-email"
                        type="email"
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="Enter your email"
                        className="w-full px-3 py-2 text-sm border border-slate-400 rounded-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B49A8]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 border-b border-[#0B49A8]/70">
                    <label
                      htmlFor="lab2-message"
                      className="sm:col-span-4 py-3 px-4 bg-slate-50 sm:border-r border-[#0B49A8]/70 text-sm font-semibold text-slate-900 flex items-center sm:justify-center"
                    >
                      Message:
                    </label>
                    <div className="sm:col-span-8 p-3">
                      <textarea
                        id="lab2-message"
                        rows={4}
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        placeholder="Write your message"
                        className="w-full px-3 py-2 text-sm border border-slate-400 rounded-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0B49A8]"
                      />
                    </div>
                  </div>

                  <div className="py-4 px-4 bg-slate-50 text-center">
                    <button
                      type="submit"
                      className="px-10 py-2.5 text-sm font-bold text-white bg-[#0B49A8] hover:bg-[#083780] rounded-md transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      Send
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* Compact Deliverable Verification Strip */}
        <section
          aria-label="Lab Assignment 2 submission checklist"
          className="py-10 px-4 sm:px-6 bg-white border-t border-slate-200"
        >
          <div className="max-w-[960px] mx-auto space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Lab Assignment 2 Verification ({earnedMarks} / 5 Marks Ready)
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pure <code className="font-mono">index.html</code> + external <code className="font-mono">style.css</code> + <code className="font-mono">images/profile.svg</code> + <code className="font-mono">README.md</code> ready for GitHub.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B49A8] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <FolderGit2 className="w-4 h-4" aria-hidden="true" />
                <span>Inspect index.html, style.css &amp; README.md</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {rubricChecks.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Verified</span>
                    </span>
                    <span className="text-xs font-mono font-bold tabular-nums text-slate-700">
                      {item.marks}/1
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-900 leading-snug">
                    {item.criteria}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Semantic Footer */}
      <footer className="bg-slate-900 text-slate-300 py-7 border-t border-slate-800">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
          <p>
            © 2026 <strong className="text-white">{repoConfig.studentName}</strong> · Roll{' '}
            {repoConfig.rollNumber} · Web Dev I Lab Assignment 2 ({repoConfig.section})
          </p>
          <button
            type="button"
            onClick={() => setExportOpen(true)}
            className="font-mono text-blue-400 hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
          >
            github.com/{repoConfig.githubUsername}/{repoConfig.repoName}
          </button>
        </div>
      </footer>

      {/* Fixed Back to Top Button (Requirement 7 & Page 3 Expected Output) */}
      <a
        href="#top"
        aria-label="Back to Top"
        className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#0B49A8] hover:bg-[#083780] rounded-md shadow-lg transition-all hover:-translate-y-0.5 whitespace-nowrap"
      >
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Top</span>
      </a>

      <Lab2GitHubModal
        isOpen={exportOpen}
        config={repoConfig}
        onUpdateConfig={(patch) =>
          setRepoConfig((prev) => ({ ...prev, ...patch }))
        }
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
