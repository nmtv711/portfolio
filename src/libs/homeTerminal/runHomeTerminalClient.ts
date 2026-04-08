/**
 * Imperative home terminal: boot sequence, session restore, and command REPL.
 * Mirrors bradeac.dev behavior; runs only in the browser (`useEffect` caller).
 */
/* eslint-disable promise/avoid-new, promise/prefer-await-to-then, @typescript-eslint/promise-function-async, unicorn/no-array-for-each, no-plusplus, prefer-destructuring, no-use-before-define, no-empty-function, no-unused-expressions -- Imperative port of reference terminal */
import type { HomeProduct, HomeSocial } from '@/data/homeTerminal';
import { AppConfig } from '@/utils/AppConfig';

export type HomeTerminalClientData = {
  /** Used for accessible name on ASCII art and `cat cv` heading. */
  authorDisplayName: string;
  asciiLines: readonly string[];
  socials: readonly HomeSocial[];
  products: readonly HomeProduct[];
};

function createEl(
  termBody: HTMLElement,
  tag: string,
  className: string,
  html?: string
) {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (html) {
    el.innerHTML = html;
  }
  termBody.append(el);
  return el;
}

function escapeHtml(str: string) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function wait(ms: number) {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });
}

export function runHomeTerminalClient(
  termBody: HTMLElement,
  data: HomeTerminalClientData,
  isActive: () => boolean = () => true
) {
  if (termBody.dataset.terminalClient === '1') {
    return;
  }
  termBody.dataset.terminalClient = '1';

  const { authorDisplayName, asciiLines, socials, products } = data;

  function typeCommand(cmdText: string) {
    return new Promise<void>((resolve) => {
      if (!isActive()) {
        resolve();
        return;
      }
      const line = createEl(termBody, 'div', 'cmd-line');
      const prompt = document.createElement('span');
      prompt.className = 'prompt';
      prompt.textContent = '$';
      const cmd = document.createElement('span');
      cmd.className = 'cmd';
      const cursor = document.createElement('span');
      cursor.className = 'block-cursor blink';
      cursor.textContent = '_';
      line.append(prompt, cmd, cursor);

      let i = 0;
      function tick() {
        if (!isActive()) {
          cursor.remove();
          resolve();
          return;
        }
        if (i < cmdText.length) {
          cmd.textContent = cmdText.slice(0, i + 1);
          i++;
          setTimeout(tick, 40 + Math.random() * 30);
        } else {
          cursor.remove();
          resolve();
        }
      }
      tick();
    });
  }

  function showAscii() {
    return new Promise<void>((resolve) => {
      if (!isActive()) {
        resolve();
        return;
      }
      const pre = createEl(termBody, 'pre', 'hero-ascii');
      pre.setAttribute('aria-label', authorDisplayName);
      let idx = 0;
      function revealLine() {
        if (!isActive()) {
          resolve();
          return;
        }
        if (idx < asciiLines.length) {
          pre.textContent = asciiLines.slice(0, idx + 1).join('\n');
          idx++;
          setTimeout(revealLine, 60);
        } else {
          resolve();
        }
      }
      revealLine();
    });
  }

  function showSocials() {
    const wrap = createEl(termBody, 'div', 'social-commands');
    socials.forEach((s) => {
      const a = document.createElement('a');
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'social-cmd glitch-hover';
      a.textContent = s.label;
      wrap.append(a);
    });
  }

  function showProducts() {
    const wrap = createEl(termBody, 'div', 'product-list');
    products.forEach((p) => {
      const a = document.createElement('a');
      a.href = p.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'product-item';
      a.innerHTML = `<span class="prompt-dim">&gt;</span> <span class="product-name glitch-hover">${escapeHtml(p.name)}</span> <span class="product-desc">— ${escapeHtml(p.description)}</span>`;
      wrap.append(a);
    });
  }

  function showInputLine() {
    const line = createEl(termBody, 'div', 'input-line');
    line.id = 'input-line';
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = '$';
    const inputWrap = document.createElement('span');
    inputWrap.className = 'input-wrap';
    const input = document.createElement('input');
    input.type = 'text';
    input.id = 'terminal-input';
    input.className = 'terminal-input';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('autocorrect', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('inputmode', 'text');
    inputWrap.append(input);
    line.append(prompt, inputWrap);
    setupInput(input, line);
    input.focus();
  }

  async function boot() {
    if (!isActive()) {
      return;
    }
    termBody.replaceChildren();

    const h1 = document.createElement('h1');
    h1.className = 'hero-name-sr';
    h1.textContent = authorDisplayName;
    termBody.append(h1);

    await wait(300);
    if (!isActive()) {
      return;
    }

    await typeCommand('whoami');
    if (!isActive()) {
      return;
    }
    await wait(150);
    if (!isActive()) {
      return;
    }
    await showAscii();
    if (!isActive()) {
      return;
    }
    createEl(
      termBody,
      'div',
      'whoami-info',
      `<span class="info-key">ROLE</span>${escapeHtml(AppConfig.terminalRole)}`
    );
    createEl(
      termBody,
      'div',
      'whoami-info',
      `<span class="info-key">LOC</span>${escapeHtml(AppConfig.terminalLocation)}`
    );
    createEl(
      termBody,
      'div',
      'whoami-info',
      `<span class="info-key">STACK</span>${escapeHtml(AppConfig.terminalStack)}`
    );
    await wait(300);
    if (!isActive()) {
      return;
    }

    await typeCommand('ls socials');
    if (!isActive()) {
      return;
    }
    await wait(100);
    if (!isActive()) {
      return;
    }
    showSocials();
    await wait(400);
    if (!isActive()) {
      return;
    }

    await typeCommand('ls products');
    if (!isActive()) {
      return;
    }
    await wait(100);
    if (!isActive()) {
      return;
    }
    showProducts();
    await wait(400);
    if (!isActive()) {
      return;
    }

    createEl(termBody, 'p', 'cmd-hint', 'Type "help" for available commands.');

    showInputLine();

    termBody.style.overflowY = 'auto';
  }

  const navEntry = performance.getEntriesByType('navigation')[0];
  const isReload =
    navEntry !== undefined && 'type' in navEntry && navEntry.type === 'reload';
  const savedState = sessionStorage.getItem('terminal-state');
  if (savedState && !isReload) {
    if (!isActive()) {
      return;
    }
    termBody.innerHTML = savedState;
    termBody.style.overflowY = 'auto';
    const savedScroll = sessionStorage.getItem('terminal-scroll');
    if (savedScroll) {
      termBody.scrollTop = Number.parseInt(savedScroll, 10);
    }
    const input = termBody.querySelector('#terminal-input');
    const inputLine = termBody.querySelector('#input-line');
    if (
      input &&
      inputLine &&
      input instanceof HTMLInputElement &&
      inputLine instanceof HTMLElement
    ) {
      setupInput(input, inputLine);
      input.focus();
    }
  } else {
    boot().catch(() => {});
  }

  function setupInput(input: HTMLInputElement, inputLine: HTMLElement) {
    let termFocused = false;
    const cmdHistory: string[] = [];
    let historyIndex = -1;

    input.addEventListener('focus', () => {
      termFocused = true;
    });
    input.addEventListener('blur', () => {
      termFocused = false;
    });
    termBody.addEventListener('click', () => {
      input.focus();
    });

    type CmdResult =
      | 'HELP'
      | 'LS_PRODUCTS'
      | 'CAT_CV'
      | 'CONTACT'
      | 'WHOAMI'
      | 'CLEAR'
      | 'NUKE'
      | string[];

    const commands: Record<string, () => CmdResult> = {
      help: () => 'HELP',
      'ls products': () => 'LS_PRODUCTS',
      'cd products': () => {
        setTimeout(() => {
          window.location.href = '/products';
        }, 600);
        return ['Navigating to products...'];
      },
      'cd cv': () => {
        setTimeout(() => {
          window.location.href = '/cv';
        }, 600);
        return ['Navigating to CV...'];
      },
      'cat cv': () => 'CAT_CV',
      'cd home': () => {
        setTimeout(() => {
          window.location.href = '/';
        }, 600);
        return ['Navigating home...'];
      },
      'cd ~': () => {
        setTimeout(() => {
          window.location.href = '/';
        }, 600);
        return ['Navigating home...'];
      },
      'cd /': () => {
        setTimeout(() => {
          window.location.href = '/';
        }, 600);
        return ['Navigating home...'];
      },
      whoami: () => 'WHOAMI',
      'cat role.txt': () => [AppConfig.terminalRole],
      'cat location.txt': () => [
        `Building things on the web from ${AppConfig.terminalLocation}.`,
      ],
      contact: () => 'CONTACT',
      'ls socials': () => ['github  twitter  linkedin  codepen  email'],
      'echo hello': () => ['hello'],
      clear: () => 'CLEAR',

      'sudo rm -rf /': () => 'NUKE',
      'sudo rm -rf .': () => 'NUKE',
      'sudo rm -rf *': () => 'NUKE',
      'sudo rm -rf ~': () => 'NUKE',
      'rm -rf /': () => ['Permission denied. Thank god.'],
      'rm -rf *': () => ['Calm down, Satan.'],
      'rm -rf .': () => ['You want to delete my portfolio? Rude.'],
      'rm -rf ~': () => ["That's my home directory. I live there."],
      'rm -rf --no-preserve-root /': () => [
        'You really know your flags. Still no.',
      ],
      ':(){ :|:& };:': () => ['Fork bomb? On a static site? Bold.'],
      'format c:': () => ['Sir, this is a Linux terminal.'],
      'del /f /s /q c:\\*': () => ['Wrong OS, but I appreciate the energy.'],
      'dd if=/dev/zero of=/dev/sda': () => [
        "Whoa whoa whoa. We don't do that here.",
      ],
      'dd if=/dev/urandom of=/dev/sda': () => [
        'Random data to disk? Creative destruction.',
      ],
      'mkfs.ext4 /dev/sda': () => ['I also like to live dangerously.'],
      'mkfs.ext4 /dev/sda1': () => ['Formatting partitions now? Thorough.'],
      'chmod -r 777 /': () => ['Security has left the chat.'],
      'chmod 000 /': () => ['And just like that, nobody can do anything.'],
      'chown -r nobody /': () => ['Nobody owns anything. Communism achieved.'],
      'mv / /dev/null': () => ['The entire filesystem? Into the void? Poetic.'],
      'cat /dev/urandom': () => ["I'm not printing infinity for you."],
      yes: () => [
        "y y y y y y y y y y y y y y y y y y y y y y y y... ok I'll stop.",
      ],
      shutdown: () => ['*pretends to shut down* ...still here.'],
      'shutdown -h now': () => ['Nice try with the flags. Still no.'],
      poweroff: () => ['You have no power here. Literally.'],
      halt: () => ["You can't halt what never truly started."],
      'init 0': () => ['Runlevel 0? In this economy?'],
      reboot: () => {
        location.reload();
        return ['Rebooting...'];
      },
      'kill -9 -1': () => ['You just tried to kill everything. Everything.'],
      'kill -9 0': () => ['Killing your own process group. Self-destructive.'],
      killall: () => ['Kill all what? Be specific with your violence.'],
      'pkill -9 -u root': () => ["Root doesn't go down that easy."],
      exit: () => ['There is no exit. Only portfolio.'],
      logout: () => [
        'You can check out any time you like, but you can never leave.',
      ],
      quit: () => ['Quitters never win.'],
      q: () => ["This isn't vim. Or is it?"],
      ':q': () => ['Not vim. But respect for trying.'],
      ':q!': () => ['You seem stressed.'],
      ':wq': () => ['Nothing to save here.'],
      'drop table': () => ['No tables were harmed in the making of this site.'],
      'drop table users': () => ['Bobby Tables sends his regards.'],
      'drop database': () => ['What database? This is pure HTML, baby.'],
      'select * from users': () => [
        'SQL injection on a static site. Bold strategy.',
      ],
      'sudo su': () => ["You're already root in my heart."],
      'su root': () => ['Access denied. But nice try, hacker.'],
      sudo: () => ['sudo what?'],
      'sudo !!': () => ["Nice try. I don't remember what you did either."],
      vim: () => ['Good luck exiting.'],
      emacs: () => ['I see you chose violence.'],
      nano: () => ['Finally, someone reasonable.'],
      neovim: () => ['Ah, a person of culture.'],
      nvim: () => ['Ah, a person of culture.'],
      'code .': () => ["VS Code can't save you here."],
      curl: () => ['Curl what? The internet is big.'],
      wget: () => ["You wouldn't download a portfolio."],
      'ssh root@localhost': () => ['Connection refused. As it should be.'],
      telnet: () => ["It's not 1995 anymore."],
      'ping localhost': () => ["127.0.0.1 is alive. You're welcome."],
      traceroute: () => ['All roads lead here.'],
      nmap: () => ['Port scanning my portfolio? Flattering.'],
      top: () => ['Process 1: portfolio.exe — CPU: 100% vibes'],
      htop: () => ['Fancy. But still just vibes in here.'],
      'ps aux': () => ['PID 1: portfolio (running since forever)'],
      free: () => ['All memory dedicated to looking cool.'],
      'df -h': () => ['/dev/portfolio  ∞G  0G  ∞G  0% /'],
      uptime: () => ["Up since you opened this tab. You're welcome."],
      'whoami --help': () => ["You're beyond help."],
      man: () => ['No manual entry for existential dread.'],
      'man man': () => ['How meta of you.'],
      history: () => ['Nice try. Your secrets are safe.'],
      pwd: () => ['/home/visitor/hoang-tran-portfolio'],
      'cd ..': () => ["You're already at the top. There is no above."],
      'ls -la': () => ['drwxr-xr-x  vibes  vibes  4096  portfolio/'],
      'cat /etc/passwd': () => [
        'root:x:0:0:just a portfolio, relax:/root:/bin/bash',
      ],
      'echo $PATH': () => ['/usr/bin/talent:/usr/bin/coffee:/usr/bin/code'],
      date: () => [new Date().toString()],
      cal: () => ['You have mass. Therefore you are a calendar.'],
      cowsay: () => ['The cow is on vacation.'],
      sl: () => ['No train here. Just good code.'],
      fortune: () => ['You will hire this developer. The stars have spoken.'],
      make: () => ['make: *** No targets. Just vibes.'],
      'make install': () => ['Portfolio already installed in your brain.'],
      'apt install': () => ["This isn't Ubuntu. This is art."],
      'brew install': () => [
        'Homebrew? On a website? I admire the confidence.',
      ],
      'npm install': () => [
        'node_modules would be bigger than this entire site.',
      ],
      'pip install': () => ['Wrong ecosystem. We use semicolons here.'],
      'cargo build': () => ['Rust fans are everywhere. Respect.'],
      'go run': () => ["Go run where? We're already here."],
      python: () => ['>>> print("this is javascript territory")'],
      node: () => ["You're already in a JS runtime. Inception."],
      'git push --force': () => ['To where? This is production. Calm down.'],
      'git reset --hard': () => ['Resetting... just kidding, nothing changed.'],
      'docker rm -f $(docker ps -aq)': () => [
        'No containers were harmed. There are none.',
      ],
    };

    window.addEventListener('beforeunload', () => {
      sessionStorage.setItem('terminal-state', termBody.innerHTML);
      sessionStorage.setItem('terminal-scroll', termBody.scrollTop.toString());
    });

    function scrollTerminal() {
      termBody.scrollTop = termBody.scrollHeight;
    }

    function clearTerminal() {
      termBody.querySelectorAll('.user-generated').forEach((el) => {
        el.remove();
      });
    }

    function nukeScreen() {
      const msgs = [
        'Removing /usr...',
        'Removing /home...',
        'Removing /etc...',
        'Removing /bin...',
        'Removing /lib...',
        'Removing /var...',
        'Removing /opt...',
        'Removing /var/hopes-and-dreams...',
        '',
        'Just kidding. Everything is fine.',
      ];

      document.body.style.animation = 'none';
      document.body.offsetHeight;
      document.body.style.animation = 'portfolio-nuke-glitch 0.15s ease 4';

      msgs.forEach((msg, i) => {
        setTimeout(() => {
          const el = document.createElement('div');
          let extra = '';
          if (i < msgs.length - 1 && msg) {
            extra = 'error';
          } else if (i === msgs.length - 1) {
            extra = 'success';
          }
          el.className = ['term-response', 'user-generated', extra]
            .filter(Boolean)
            .join(' ');
          el.textContent = msg;
          inputLine.parentNode?.insertBefore(el, inputLine);
          scrollTerminal();
        }, i * 350);
      });
    }

    function processCommand(raw: string) {
      const trimmed = raw.trim().toLowerCase();
      if (!trimmed) {
        return;
      }

      const historyLine = document.createElement('div');
      historyLine.className = 'term-history user-generated';
      historyLine.innerHTML = `<span class="prompt">$</span> <span class="cmd">${escapeHtml(raw.trim())}</span>`;

      inputLine.parentNode?.insertBefore(historyLine, inputLine);

      input.value = '';

      const handler = commands[trimmed];

      if (handler) {
        const result = handler();
        if (result === 'CLEAR') {
          clearTerminal();
          return;
        }
        if (result === 'HELP') {
          const heading = document.createElement('div');
          heading.className = 'help-heading user-generated';
          heading.textContent = 'Available commands:';
          inputLine.parentNode?.insertBefore(heading, inputLine);
          const lines = [
            '  ls products     — list products',
            '  ls socials      — list social links',
            '  cd products     — go to products',
            '  cat cv          — quick CV overview',
            '  cd cv           — view full CV',
            '  cd home         — go home',
            '  whoami          — who am I?',
            '  contact         — get in touch',
            '  clear           — clear terminal',
            '  help            — show this message',
          ];
          lines.forEach((l) => {
            const el = document.createElement('div');
            el.className = 'term-response success user-generated';
            el.textContent = l;
            inputLine.parentNode?.insertBefore(el, inputLine);
          });
          const hint = document.createElement('p');
          hint.className = 'cmd-hint user-generated';
          hint.textContent = "Some commands aren't listed. Try things.";
          inputLine.parentNode?.insertBefore(hint, inputLine);
          scrollTerminal();
          return;
        }
        if (result === 'NUKE') {
          nukeScreen();
          return;
        }
        if (result === 'WHOAMI') {
          const pre = document.createElement('pre');
          pre.className = 'hero-ascii user-generated';
          pre.setAttribute('aria-label', authorDisplayName);
          pre.textContent = asciiLines.join('\n');
          inputLine.parentNode?.insertBefore(pre, inputLine);
          [
            `<span class="info-key">ROLE</span>${escapeHtml(AppConfig.terminalRole)}`,
            `<span class="info-key">LOC</span>${escapeHtml(AppConfig.terminalLocation)}`,
            `<span class="info-key">STACK</span>${escapeHtml(AppConfig.terminalStack)}`,
          ].forEach((html) => {
            const el = document.createElement('div');
            el.className = 'whoami-info user-generated';
            el.innerHTML = html;
            inputLine.parentNode?.insertBefore(el, inputLine);
          });
          scrollTerminal();
          return;
        }
        if (result === 'CAT_CV') {
          const cvLines = [
            `<span class="cv-name">${escapeHtml(authorDisplayName)}</span> — ${escapeHtml(AppConfig.terminalRole)}`,
            `<span class="cv-dim">${escapeHtml(AppConfig.terminalLocation)} · ${escapeHtml(AppConfig.terminalStack)}</span>`,
            '',
            '<span class="cv-heading">DETAILS</span>',
            '  Work history and education are on the CV page.',
            '',
            '<span class="cv-dim">Full CV → </span><a href="/cv">/cv</a>',
          ];
          cvLines.forEach((line) => {
            const el = document.createElement('div');
            el.className = `term-response user-generated${line === '' ? ' cv-spacer' : ''}`;
            el.innerHTML = line || '&nbsp;';
            inputLine.parentNode?.insertBefore(el, inputLine);
          });
          scrollTerminal();
          return;
        }
        if (result === 'CONTACT') {
          const el = document.createElement('div');
          el.className = 'term-response success user-generated';
          const mailHref = AppConfig.social.email;
          const mailLabel = mailHref.replace(/^mailto:/i, '');
          el.innerHTML = `<a href="${mailHref}">${escapeHtml(mailLabel)}</a>`;
          inputLine.parentNode?.insertBefore(el, inputLine);
          scrollTerminal();
          return;
        }
        if (result === 'LS_PRODUCTS') {
          const wrap = document.createElement('div');
          wrap.className = 'product-list user-generated';
          products.forEach((p) => {
            const a = document.createElement('a');
            a.href = p.url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'product-item';
            a.innerHTML = `<span class="prompt-dim">&gt;</span> <span class="product-name glitch-hover">${escapeHtml(p.name)}</span> <span class="product-desc">— ${escapeHtml(p.description)}</span>`;
            wrap.append(a);
          });
          inputLine.parentNode?.insertBefore(wrap, inputLine);
          scrollTerminal();
          return;
        }
        if (Array.isArray(result)) {
          result.forEach((line, i) => {
            setTimeout(() => {
              const el = document.createElement('div');
              el.className = 'term-response success user-generated';
              el.textContent = line;
              inputLine.parentNode?.insertBefore(el, inputLine);
              scrollTerminal();
            }, i * 60);
          });
        }
      } else {
        const el = document.createElement('div');
        el.className = 'term-response error user-generated';
        el.textContent = `command not found: ${escapeHtml(trimmed)}. Type "help" for available commands.`;
        inputLine.parentNode?.insertBefore(el, inputLine);
      }

      scrollTerminal();
    }

    const completions = Object.keys(commands);

    function tabComplete() {
      const val = input.value.trim().toLowerCase();
      if (!val) {
        return;
      }
      const matches = completions.filter((c) => c.startsWith(val) && c !== val);
      if (matches.length === 1) {
        const only = matches[0];
        if (only) {
          input.value = only;
        }
      } else if (matches.length > 1) {
        const first = matches[0];
        if (!first) {
          return;
        }
        let prefix = first;
        for (let i = 1; i < matches.length; i++) {
          const m = matches[i];
          if (!m) {
            continue;
          }
          while (!m.startsWith(prefix)) {
            prefix = prefix.slice(0, -1);
          }
        }
        if (prefix.length > val.length) {
          input.value = prefix;
        } else {
          const el = document.createElement('div');
          el.className = 'term-response user-generated';
          el.textContent = matches.join('  ');
          inputLine.parentNode?.insertBefore(el, inputLine);
          scrollTerminal();
        }
      }
    }

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && termFocused) {
        e.preventDefault();
        tabComplete();
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        const val = input.value.trim();
        if (val) {
          cmdHistory.push(val);
          historyIndex = cmdHistory.length;
        }
        processCommand(input.value);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (cmdHistory.length > 0 && historyIndex > 0) {
          historyIndex--;
          input.value = cmdHistory[historyIndex] ?? '';
        }
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < cmdHistory.length - 1) {
          historyIndex++;
          input.value = cmdHistory[historyIndex] ?? '';
        } else {
          historyIndex = cmdHistory.length;
          input.value = '';
        }
      }
    });
  }
}
