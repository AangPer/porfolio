// Builds the site and publishes it to GitHub Pages through the gh-pages branch,
// which only holds the generated files and is replaced every time.
import { execFileSync, execSync } from 'node:child_process'
import { rmSync } from 'node:fs'

const git = (args, cwd) =>
  execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()

const remote = git(['remote', 'get-url', 'origin'])
const [, owner, repo] = remote.match(/github\.com[:/]([^/]+)\/(.+?)(?:\.git)?$/)
const commit = git(['log', '-1', '--format=%h'])
const [name, email] = git(['log', '-1', '--format=%an%n%ae']).split('\n')

rmSync('out', { recursive: true, force: true })
execSync('npm test && npm run build', {
  stdio: 'inherit',
  env: {
    ...process.env,
    BASE_PATH: `/${repo}`,
    SITE_URL: `https://${owner.toLowerCase()}.github.io/${repo}`
  }
})

const as = ['-c', `user.name=${name}`, '-c', `user.email=${email}`]
git(['init', '-q', '-b', 'gh-pages'], 'out')
git(['add', '-A'], 'out')
git([...as, 'commit', '-q', '-m', `Publish ${commit}`], 'out')
git(['push', '--force', remote, 'gh-pages'], 'out')
rmSync('out/.git', { recursive: true, force: true })
console.log(`Published https://${owner.toLowerCase()}.github.io/${repo}/`)
