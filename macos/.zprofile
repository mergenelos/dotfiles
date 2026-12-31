# The following lines were added by Docker Desktop to add commands to your PATH.
export PATH="$PATH:/Users/mergenelos/.docker/bin"
# End of Docker Desktop section.

eval "$(/opt/homebrew/bin/brew shellenv)"


# Added by Toolbox App
export PATH="$PATH:/Users/mergenelos/Library/Application Support/JetBrains/Toolbox/scripts"


# Setting PATH for Python 3.13
# The original version is saved in .zprofile.pysave
PATH="/Library/Frameworks/Python.framework/Versions/3.13/bin:${PATH}"
export PATH

# Hermes Agent command
case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *) export PATH="$HOME/.local/bin:$PATH" ;; esac

export PATH="$HOME/.elan/bin:$PATH"

# Added by swiftly
. '/Users/mergenelos/.swiftly/env.sh'