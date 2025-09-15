#!/usr/bin/env sh

sketchybar --add item     calendar right               \
           --set calendar icon=cal                     \
                          icon.color=$BLACK            \
                          icon.font="$FONT" \
                          icon.padding_left=1          \
                          icon.padding_right=1         \
                          icon.drawing=on             \
                          label.color=$BLACK           \
                          label.padding_left=1         \
                          label.padding_right=1        \
                          background.color=0xffb8c0e0  \
                          background.height=10         \
                          background.corner_radius=1
