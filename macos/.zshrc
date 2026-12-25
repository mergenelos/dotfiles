#sh ~/.config/scripts/tmux_zsh_autostart.sh

export HOMEBREW_NO_AUTO_UPDATE=1
export HOMEBREW_NO_ENV_HINTS=1
#export HOMEBREW_DOWNLOAD_CONCURRENCY=1

HISTFILE=~/.zsh_history # location of the history file
HISTFILESIZE=100000 # history limit of the file on disk
HISTSIZE=200000 # current session's history limit
SAVEHIST=500000 # zsh saves this many lines from the in-memory history list to the history file upon shell exit
setopt EXTENDED_HISTORY          # Write the history file in the ":start:elapsed;command" format.
setopt INC_APPEND_HISTORY        # Write to the history file immediately, not when the shell exits.
setopt SHARE_HISTORY             # Share history between all sessions.
setopt HIST_EXPIRE_DUPS_FIRST    # Expire duplicate entries first when trimming history.
setopt HIST_IGNORE_DUPS          # Don\'t record an entry that was just recorded again.
setopt HIST_IGNORE_ALL_DUPS      # Delete old recorded entry if new entry is a duplicate.
setopt HIST_FIND_NO_DUPS         # Do not display a line previously found.
setopt HIST_IGNORE_SPACE         # Don\'t record an entry starting with a space.
setopt HIST_SAVE_NO_DUPS         # Don\'t write duplicate entries in the history file.
setopt HIST_REDUCE_BLANKS        # Remove superfluous blanks before recording entry.

fastfetch;

# Completion styling
zstyle ':completion:*' matcher-list 'm:{a-z}={A-Za-z}'
zstyle ':completion:*' list-colors "${(s.:.)LS_COLORS}"
zstyle ':completion:*' menu no
zstyle ':fzf-tab:complete:cd:*' fzf-preview 'ls --color $realpath'
zstyle ':fzf-tab:complete:__zoxide_z:*' fzf-preview 'ls --color $realpath'


source /opt/homebrew/share/zsh-autocomplete/zsh-autocomplete.plugin.zsh
source /opt/homebrew/share/zsh-autosuggestions/zsh-autosuggestions.zsh
source /opt/homebrew/share/zsh-syntax-highlighting/zsh-syntax-highlighting.zsh
source /opt/homebrew/share/zsh-history-substring-search/zsh-history-substring-search.zsh
source /opt/homebrew/share/zsh-you-should-use/you-should-use.plugin.zsh


# load completions
autoload -U compinit && compinit


# load fzf keybindings and completions
eval "$(fzf --zsh)"

# start Starship prompt
eval "$(starship init zsh)"

# start zoxide
eval "$(zoxide init --cmd cd zsh)"
# z command can be used instead of cd 
# zi is equavlant of fzf for zoxide 
# while typing out terms use 'z locationName space tab' to show related locatins in zi form

#exports
export BROWSER=/usr/bin/firefox
export TERMINAL=/opt/homebrew/bin/kitty
export EDITOR=/usr/bin/vim
export VISUAL=/opt/homebrew/bin/code
export FILEMANAGER=/usr/bin/pcmanfm
export MENU=/home/mak/.config/rofi/bin/launcher_text
export DMENU="dmenu_run -fn 'UbuntuMono Nerd Font:pixelsize=18' -nb '#073642' -nf '#888888' -sb '#00BAA7' -sf '#ffffff' -i -p 'Run:'"
export TMUX_CONF=~/.config/tmux/tmux.conf
# Color man pages
export LESS_TERMCAP_mb=$'\E[01;32m'
export LESS_TERMCAP_md=$'\E[01;32m'
export LESS_TERMCAP_me=$'\E[0m'
export LESS_TERMCAP_se=$'\E[0m'
export LESS_TERMCAP_so=$'\E[01;47;34m'
export LESS_TERMCAP_ue=$'\E[0m'
export LESS_TERMCAP_us=$'\E[01;36m'
export LESS=-r

# set ls and eza colors
export LS_COLORS="$(vivid generate catppuccin-mocha)"

## Alias section
alias cp="cp -i"                                                # Confirm before overwriting something
alias df='df -h'                                                # Human-readable sizes
alias free='free -m'                                            # Show sizes in MB
alias gitu='git add . && git commit && git push'
alias cd..='cd ..'
alias 'cd.'='cd ..'
alias cd~='cd ~'
alias ls='eza --icons'
alias 'ls -la'='eza --icons -la'
alias 'ls-size'='eza --icons --total-size -lah'
alias lsd='lsd -hla --group-dirs first'
alias ll='ls -lh --color'
alias lt='ls --color --human-readable --size -1 -S --classify'
alias mnt="mount | awk -F' ' '{ printf \"%s\t%s\n\",\$1,\$3; }' | column -t | egrep ^/dev/ | sort" #list mounted devices
#alias gh='history|grep' #search history
alias left='ls --color -t -1' #sort by modified
alias count='find . -type f | wc -l' #count files in directory and subs
alias ve='python3 -m venv ./venv' #python virtual
alias va='source ./venv/bin/activate' #activate virtual
alias cpv='rsync -ah --info=progress2' #same as cp
alias tcn='mv --force -t ~/.local/share/Trash ' #move to trash
#Here’s an alias to find the top level of a Git project, no matter where in that project you are currently working, and then to change directory to it, change to the master branch, and perform a Git pull:
alias startgit='cd `git rev-parse --show-toplevel` && git checkout master && git pull'
#returns you to the Git project’s top level
alias cg='cd `git rev-parse --show-toplevel`'
#alias j='autojump'
#alias open='xdg-open'
alias subl="/opt/sublime_text/sublime_text %F"
alias anaconda-activate='source /opt/anaconda/bin/activate root'
alias anaconda-deactivate='source /opt/anaconda/bin/deactivate root'
alias restart-plasma='systemctl --user restart plasma-plasmashell.service'
alias tmuxStart='sh ~/.config/scripts/tmux_zsh_autostart.sh'
alias gitlazy=lazygit
alias cheatsheet=navi
alias controlCenter=glances
alias keepLook=entr
alias pping=prettyping
alias jupyterlab="/opt/homebrew/opt/jupyterlab/bin/jupyter-lab"

function minicondaInit()
{
  eval "$(conda "shell.$(basename "${SHELL}")" hook)"
}
export PATH="$HOME/.local/bin:$PATH"

# Added by LM Studio CLI (lms)
export PATH="$PATH:/Users/mergenelos/.lmstudio/bin"
# End of LM Studio CLI section

