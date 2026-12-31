"use strict";var qe=Object.create;var v=Object.defineProperty;var Le=Object.getOwnPropertyDescriptor;var Ve=Object.getOwnPropertyNames;var Ne=Object.getPrototypeOf,Fe=Object.prototype.hasOwnProperty;var je=(r,o)=>{for(var e in o)v(r,e,{get:o[e],enumerable:!0})},Q=(r,o,e,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let a of Ve(o))!Fe.call(r,a)&&a!==e&&v(r,a,{get:()=>o[a],enumerable:!(t=Le(o,a))||t.enumerable});return r};var $=(r,o,e)=>(e=r!=null?qe(Ne(r)):{},Q(o||!r||!r.__esModule?v(e,"default",{value:r,enumerable:!0}):e,r)),ke=r=>Q(v({},"__esModule",{value:!0}),r);var da={};je(da,{default:()=>ca});module.exports=ke(da);var u=require("@raycast/api"),xe=require("@raycast/utils");var s=require("@raycast/api"),W=$(require("react")),R=require("react/jsx-runtime");function ze(r,o=100){return r.length>o?r.slice(0,o)+" ...":r}function K(r){let o=r.error,e=()=>{(0,s.launchCommand)({name:s.environment.commandName,type:s.LaunchType.UserInitiated})};return(0,R.jsx)(s.MenuBarExtra,{icon:r.icon,isLoading:r.isLoading,title:r.title,tooltip:r.tooltip,children:o?(0,R.jsx)(A,{title:`Error: ${o}`,icon:{source:s.Icon.Warning},onAction:e}):r.children})}function A(r){return(0,R.jsx)(s.MenuBarExtra.Item,{title:ze(r.title),icon:r.icon,subtitle:r.subtitle,shortcut:r.shortcut,onAction:r.onAction,tooltip:r.tooltip})}function Ge(r,o){if(!o)return{shown:r,hidden:0};if(W.default.isValidElement(r))return{shown:[r],hidden:0};let e=r;if(!e||e.length<=0)return{shown:void 0,hidden:0};let t=o||10,a=e.slice(0,t),n=e.length-a.length;return{shown:a,hidden:n}}function He(r,o){if(!(!r||r.length<=0))return r.join(o)}function L(r){let o=He([r.title,r.subtitle].filter(n=>n)," "),{shown:e,hidden:t}=Ge(r.children,r.maxChildren),a=e===void 0||e.length<=0;return(0,R.jsxs)(s.MenuBarExtra.Section,{title:o,children:[e,t>0&&r.moreElement&&r.moreElement(t),a&&r.emptyElement&&r.emptyElement]})}function Y(){return(0,R.jsx)(s.MenuBarExtra.Item,{title:"Configure Command",shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},icon:s.Icon.Gear,onAction:()=>(0,s.openCommandPreferences)()})}function X(r){let o=r.min||1,e=r.max||100,t=r.default||10,n=(0,s.getPreferenceValues)()[r.name]||"",m=Number(n);return isNaN(m)||m<o||m>e?t:m}var l=require("@raycast/api"),b=require("react/jsx-runtime");var Z=({sortQuery:r,setSortQuery:o,data:e})=>o?(0,b.jsxs)(l.MenuBarExtra.Submenu,{title:"Sort By",icon:l.Icon.ArrowUp,children:[e.filter(({value:t})=>!t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,b.jsx)(J,{title:t,value:a,sortQuery:r??"",setSortQuery:o},a||"relevance")),e.some(({value:t})=>t.startsWith("sort:reaction"))&&(0,b.jsx)(l.MenuBarExtra.Section,{title:"Most Reactions",children:e.filter(({value:t})=>t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,b.jsx)(J,{title:t,value:a,sortQuery:r??"",setSortQuery:o},a))})]}):(0,b.jsx)(b.Fragment,{}),J=({title:r,value:o,sortQuery:e,setSortQuery:t})=>(0,b.jsx)(l.MenuBarExtra.Item,{title:r,icon:e===o?{source:l.Icon.CheckCircle,tintColor:l.Color.Green}:l.Icon.Circle,onAction:()=>t(o)});var M=require("@raycast/api");var i=$(require("graphql-tag")),E=i.default`
  fragment ShortRepositoryFields on Repository {
    id
    defaultBranchRef {
      target {
        oid
      }
    }
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    mergeCommitAllowed
    squashMergeAllowed
    rebaseMergeAllowed
    autoMergeAllowed
  }
`,Qe=i.default`
  fragment DiscussionFields on Discussion {
    id
    title
    bodyText
    publishedAt
    repository {
      ...ShortRepositoryFields
    }
    url
    upvoteCount
    category {
      name
      emoji
      emojiHTML
    }
    comments {
      totalCount
    }
    answer {
      bodyText
    }
    author {
      login
      avatarUrl
    }
  }
  ${E}
`,I=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,C=i.default`
  fragment AuthorFields on Actor {
    ... on Bot {
      id
      login
      avatarUrl(size: 64)
    }
    ... on User {
      ...UserFields
    }
    ... on Mannequin {
      id
      login
      avatarUrl(size: 64)
    }
    ... on Organization {
      id
      login
      name
      avatarUrl(size: 64)
    }
    ... on EnterpriseUserAccount {
      id
      login
      name
      avatarUrl(size: 64)
    }
  }
  ${I}
`,_=i.default`
  fragment IssueFields on Issue {
    id
    url
    title
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            id
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    comments(first: 0) {
      totalCount
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
  }
  ${C}
  ${E}
  ${I}
`,$e=i.default`
  fragment IssueDetailFields on Issue {
    id
    url
    title
    body
    number
    closed
    state
    stateReason
    updatedAt
    author {
      ...AuthorFields
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
        isDefault
      }
    }
    linkedBranches(first: 50) {
      totalCount
      nodes {
        ... on LinkedBranch {
          id
          ref {
            name
          }
        }
      }
    }
    milestone {
      id
      title
    }
    repository {
      ...ShortRepositoryFields
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 25) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${C}
  ${E}
  ${I}
`,ee=i.default`
  fragment IssueMentionFields on Issue {
    number
    title
    closed
    stateReason
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,te=i.default`
  fragment PullRequestMentionFields on PullRequest {
    number
    title
    closed
    merged
    isDraft
    repository {
      nameWithOwner
    }
    author {
      login
    }
  }
`,ae=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,We=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,re=i.default`
  fragment ProjectFields on ProjectV2 {
    id
    title
    public
    number
    readme
    closed
    shortDescription
    url
    createdAt
    creator {
      ...AuthorFields
    }
    updatedAt
    views(first: 50) {
      totalCount
      nodes {
        ...ProjectViewerFields
      }
    }
    viewerCanClose
    viewerCanUpdate
    viewerCanReopen
  }
  ${C}
  ${We}
`,V=i.default`
  fragment PullRequestFields on PullRequest {
    id
    title
    permalink
    merged
    number
    isDraft
    closed
    updatedAt
    mergeable
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    headRefName
    headRef {
      name
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 0) {
      totalCount
    }
    latestOpinionatedReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    latestReviews(first: 20) {
      nodes {
        state
        author {
          __typename
          login
        }
      }
    }
    reviewThreads(first: 100) {
      totalCount
      nodes {
        comments(first: 0) {
          totalCount
        }
      }
    }
    reviews(first: 100) {
      totalCount
      nodes {
        bodyText
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
  }
  ${E}
  ${C}
  ${I}
`,Ke=i.default`
  fragment PullRequestDetailsFields on PullRequest {
    id
    title
    body
    permalink
    merged
    number
    isDraft
    closed
    createdAt
    updatedAt
    additions
    deletions
    mergeable
    isMergeQueueEnabled
    isInMergeQueue
    mergeStateStatus
    autoMergeRequest {
      enabledAt
      mergeMethod
    }
    milestone {
      id
      title
    }
    reviewDecision
    repository {
      ...ShortRepositoryFields
    }
    baseRefName
    baseRef {
      name
    }
    headRefName
    headRef {
      name
    }
    labels(first: 50, orderBy: { field: NAME, direction: ASC }) {
      totalCount
      nodes {
        id
        name
        color
      }
    }
    author {
      ...AuthorFields
    }
    comments(first: 0) {
      totalCount
    }
    reviewRequests(first: 50) {
      totalCount
      nodes {
        requestedReviewer {
          ... on Team {
            id
            teamName: name
            teamAvatarURL: avatarUrl(size: 64)
          }
          ... on User {
            id
            githubUsername: login
            userName: name
            userAvatarURL: avatarUrl(size: 64)
          }
          ... on Mannequin {
            id
            githubUsername: login
            userAvatarURL: avatarUrl(size: 64)
          }
        }
      }
    }
    latestOpinionatedReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    latestReviews(first: 50) {
      nodes {
        state
        author {
          __typename
          ...AuthorFields
        }
      }
    }
    commits(last: 1) {
      nodes {
        commit {
          statusCheckRollup {
            state
          }
        }
      }
    }
    assignees(first: 50) {
      totalCount
      nodes {
        ... on User {
          ...UserFields
        }
      }
    }
    projectsV2(first: 20) {
      totalCount
      nodes {
        id
        title
      }
    }
  }
  ${E}
  ${C}
  ${I}
`,Ye=i.default`
  fragment PullRequestCommitFields on PullRequest {
    commits(last: $numberOfItems, before: $before) {
      totalCount
      nodes {
        commit {
          id
          authoredDate
          message
          oid
          abbreviatedOid
          author {
            avatarUrl(size: 64)
            name
          }
          statusCheckRollup {
            state
          }
          url
          treeUrl
        }
      }
      pageInfo {
        hasPreviousPage
        startCursor
      }
    }
  }
`,ne=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,N=i.default`
  fragment ExtendedRepositoryFields on Repository {
    id
    nameWithOwner
    name
    owner {
      login
      avatarUrl(size: 64)
    }
    url
    updatedAt
    pushedAt
    stargazerCount
    isArchived
    isFork
    isPrivate
    viewerHasStarred
    primaryLanguage {
      id
      name
      color
    }
  }
`,Xe=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Je=i.default`
  mutation createLinkedBranch($input: CreateLinkedBranchInput!) {
    createLinkedBranch(input: $input) {
      clientMutationId
      linkedBranch {
        ref {
          id
          name
        }
      }
    }
  }
`,Ze=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,et=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,tt=i.default`
  query searchDiscussions($query: String!, $numberOfItems: Int!, $after: String) {
    searchDiscussions: search(query: $query, type: DISCUSSION, first: $numberOfItems, after: $after) {
      nodes {
        ...DiscussionFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${Qe}
`,at=i.default`
  query getGitHubDiscussionNumber($filter: String!) {
    search(query: $filter, type: DISCUSSION, first: 1) {
      nodes {
        ... on Discussion {
          number
          url
        }
      }
    }
  }
`,rt=i.default`
  query repositoryCollaboratorsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      issue(number: $issueNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${I}
`,nt=i.default`
  query repositoryProjectsForIssues($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      issue(number: $issueNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,ot=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${$e}
`,it=i.default`
  query searchIssues($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      nodes {
        ...IssueFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${_}
`,st=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${_}
`,ut=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,pt=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,lt=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,yt=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ct=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,dt=i.default`
  mutation createIssue(
    $repositoryId: ID!
    $title: String!
    $body: String!
    $assigneeIds: [ID!]!
    $labelIds: [ID!]!
    $milestoneId: ID
    $issueTypeId: ID
  ) {
    createIssue(
      input: {
        repositoryId: $repositoryId
        title: $title
        body: $body
        assigneeIds: $assigneeIds
        labelIds: $labelIds
        milestoneId: $milestoneId
        issueTypeId: $issueTypeId
      }
    ) {
      issue {
        ...IssueFields
      }
    }
  }
  ${_}
`,St=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${ee}
`,bt=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${te}
`,It=i.default`
  query issueOrPullRequestMention($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      issueOrPullRequest(number: $number) {
        __typename
        ... on Issue {
          ...IssueMentionFields
        }
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${ee}
  ${te}
`,gt=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${ae}
`,Mt=i.default`
  query viewerRepositoryMentions($numberOfItems: Int!) {
    viewer {
      repositories(
        first: $numberOfItems
        orderBy: { field: PUSHED_AT, direction: DESC }
        ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]
      ) {
        nodes {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${ae}
`,mt=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Rt=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${re}
`,At=i.default`
  query searchPullRequests($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, type: ISSUE, first: $numberOfItems, after: $after) {
      edges {
        node {
          ...PullRequestFields
        }
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${V}
`,Pt=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${Ke}
`,Et=i.default`
  query repositoryCollaboratorsForPullRequests(
    $owner: String!
    $name: String!
    $pullRequestNumber: Int!
    $searchQuery: String
  ) {
    repository(owner: $owner, name: $name) {
      collaborators(first: 25, query: $searchQuery) {
        totalCount
        nodes {
          ... on User {
            ...UserFields
          }
        }
      }
      pullRequest(number: $pullRequestNumber) {
        assignees(first: 25) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
  ${I}
`,Ct=i.default`
  query repositoryProjectsForPullRequests($owner: String!, $name: String!, $pullRequestNumber: Int!) {
    repository(owner: $owner, name: $name) {
      projectsV2(first: 50, orderBy: { field: TITLE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
      pullRequest(number: $pullRequestNumber) {
        projectsV2(first: 50) {
          totalCount
          nodes {
            id
          }
        }
      }
    }
  }
`,_t=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Ye}
`,Dt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ft=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ut=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,xt=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,vt=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Tt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ht=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,wt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,Ot=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,Bt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,qt=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,Lt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Vt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Nt=i.default`
  mutation createPullRequest(
    $repositoryId: ID!
    $into: String!
    $from: String!
    $title: String!
    $body: String!
    $isDraft: Boolean!
  ) {
    createPullRequest(
      input: {
        repositoryId: $repositoryId
        baseRefName: $into
        headRefName: $from
        title: $title
        body: $body
        draft: $isDraft
      }
    ) {
      pullRequest {
        id
      }
    }
  }
`,Ft=i.default`
  mutation initPullRequest(
    $pullRequestId: ID!
    $reviewersIds: [ID!]!
    $assigneeIds: [ID!]!
    $labelsIds: [ID!]!
    $milestoneId: ID
  ) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: $reviewersIds }) {
      pullRequest {
        id
        reviewRequests {
          totalCount
        }
      }
    }
    updatePullRequest(
      input: {
        pullRequestId: $pullRequestId
        assigneeIds: $assigneeIds
        labelIds: $labelsIds
        milestoneId: $milestoneId
      }
    ) {
      pullRequest {
        ...PullRequestFields
      }
    }
  }
  ${V}
`,jt=i.default`
  query searchRepositories($query: String!, $numberOfItems: Int!, $after: String) {
    search(query: $query, first: $numberOfItems, after: $after, type: REPOSITORY) {
      nodes {
        ...ExtendedRepositoryFields
      }
      pageInfo {
        endCursor
        hasNextPage
      }
    }
  }
  ${N}
`,kt=i.default`
  query myLatestRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: RepositoryOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      repositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          endCursor
          hasNextPage
        }
      }
    }
  }
  ${N}
`,zt=i.default`
  query milestonesForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      milestones(first: 25, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
          number
        }
      }
    }
  }
`,Gt=i.default`
  query commentsForPullRequest($owner: String!, $name: String!, $number: Int!) {
    repository(owner: $owner, name: $name) {
      pullRequest(number: $number) {
        comments(first: 100) {
          nodes {
            author {
              login
            }
            body
          }
        }
      }
    }
  }
`,Ht=i.default`
  query dataForRepository($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      mergeCommitAllowed
      squashMergeAllowed
      rebaseMergeAllowed
      autoMergeAllowed
      defaultBranchRef {
        id
        name
        target {
          ...CommitFields
        }
      }
      issueTypes(orderBy: { direction: ASC, field: NAME }, first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isEnabled
        }
      }
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50) {
        totalCount
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
      collaborators(first: 50) {
        totalCount
        nodes {
          ...UserFields
        }
      }
      labels(first: 50) {
        totalCount
        nodes {
          id
          name
          color
          isDefault
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          id
          title
        }
      }
      milestones(first: 50, states: OPEN, orderBy: { field: DUE_DATE, direction: ASC }) {
        totalCount
        nodes {
          id
          title
        }
      }
      owner {
        __typename
        ... on Organization {
          projectsV2(first: 50) {
            totalCount
            nodes {
              id
              title
            }
          }
        }
      }
      pullRequestTemplates {
        body
      }
      issueTemplates {
        name
        about
        title
        body
      }
    }
  }
  ${ne}
  ${I}
`,Qt=i.default`
  query searchRepositoryBranches($owner: String!, $name: String!, $query: String!) {
    repository(owner: $owner, name: $name) {
      refs(refPrefix: "refs/heads/", direction: ASC, first: 50, query: $query) {
        nodes {
          id
          name
          target {
            ...CommitFields
          }
        }
      }
    }
  }
  ${ne}
`,$t=i.default`
  query repositoryIssues($owner: String!, $name: String!) {
    repository(owner: $owner, name: $name) {
      url
      defaultBranchRef {
        id
        name
        target {
          oid
        }
      }
      issues(first: 50, states: OPEN, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes {
          ...IssueFields
        }
      }
    }
  }
  ${_}
`,Wt=i.default`
  query repositoryReleases($name: String!, $owner: String!, $numberOfItems: Int!, $after: String) {
    repository(name: $name, owner: $owner) {
      ... on Repository {
        releases(first: $numberOfItems, after: $after, orderBy: { field: CREATED_AT, direction: DESC }) {
          nodes {
            ...ReleaseFields
          }
          pageInfo {
            endCursor
            hasNextPage
          }
        }
      }
    }
  }
  ${Xe}
`,Kt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Yt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Xt=i.default`
  query myStarredRepositories(
    $numberOfItems: Int!
    $after: String
    $orderByField: StarOrderField!
    $orderByDirection: OrderDirection!
  ) {
    viewer {
      starredRepositories(
        first: $numberOfItems
        after: $after
        orderBy: { field: $orderByField, direction: $orderByDirection }
      ) {
        nodes {
          ...ExtendedRepositoryFields
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  }
  ${N}
`,Jt=i.default`
  query getViewer {
    viewer {
      ...UserFields
      organizations(first: 50) {
        totalCount
        nodes {
          avatarUrl
          login
        }
      }
      projectsV2(first: 50) {
        totalCount
        nodes {
          ...ProjectFields
        }
      }
    }
  }
  ${I}
  ${re}
`,Zt=i.default`
  query getViewerStats {
    viewer {
      ...UserFields
      bio
      company
      location
      url
      websiteUrl
      createdAt
      followers {
        totalCount
      }
      following {
        totalCount
      }
      starredRepositories {
        totalCount
      }
      pullRequestsAuthored: pullRequests {
        totalCount
      }
      pullRequestsMerged: pullRequests(states: [MERGED]) {
        totalCount
      }
      pullRequestsOpen: pullRequests(states: [OPEN]) {
        totalCount
      }
      issuesAuthored: issues {
        totalCount
      }
      issuesOpen: issues(states: [OPEN]) {
        totalCount
      }
      contributionsCollection {
        totalCommitContributions
      }
      publicRepos: repositories(ownerAffiliations: OWNER, privacy: PUBLIC) {
        totalCount
      }
      ownedRepositories: repositories(ownerAffiliations: OWNER) {
        totalCount
      }
    }
    rateLimit {
      remaining
      limit
      used
      resetAt
    }
  }
  ${I}
`,ea=i.default`
  query getViewerStatsDetails($repositoriesCount: Int = 100) {
    viewer {
      recentPullRequests: pullRequests(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenPullRequests: pullRequests(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      recentIssues: issues(first: 5, orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          state
          repository {
            nameWithOwner
          }
        }
      }
      recentOpenIssues: issues(first: 5, states: [OPEN], orderBy: { field: UPDATED_AT, direction: DESC }) {
        nodes {
          id
          number
          title
          url
          repository {
            nameWithOwner
          }
        }
      }
      ownedRepositories: repositories(
        first: $repositoriesCount
        ownerAffiliations: OWNER
        orderBy: { field: STARGAZERS, direction: DESC }
      ) {
        nodes {
          id
          nameWithOwner
          url
          stargazerCount
          forkCount
        }
      }
      organizations(first: 20) {
        nodes {
          id
          login
          name
          avatarUrl
          url
        }
      }
    }
  }
`,ta=i.default`
  query widgetItem($nodeId: ID!) {
    node(id: $nodeId) {
      __typename
      ... on PullRequest {
        ...PullRequestFields
      }
      ... on Issue {
        ...IssueFields
      }
    }
  }
  ${V}
  ${_}
`,aa=(r,o,e,t)=>r();function oe(r,o=aa){return{createLinkedBranch(e,t,a){return o(n=>r.request({document:Je,variables:e,requestHeaders:{...t,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return o(n=>r.request({document:Ze,variables:e,requestHeaders:{...t,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return o(n=>r.request({document:et,variables:e,requestHeaders:{...t,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return o(n=>r.request({document:tt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return o(n=>r.request({document:at,variables:e,requestHeaders:{...t,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return o(n=>r.request({document:rt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return o(n=>r.request({document:nt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return o(n=>r.request({document:ot,variables:e,requestHeaders:{...t,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return o(n=>r.request({document:it,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return o(n=>r.request({document:st,variables:e,requestHeaders:{...t,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return o(n=>r.request({document:ut,variables:e,requestHeaders:{...t,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return o(n=>r.request({document:pt,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return o(n=>r.request({document:lt,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return o(n=>r.request({document:yt,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return o(n=>r.request({document:ct,variables:e,requestHeaders:{...t,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return o(n=>r.request({document:dt,variables:e,requestHeaders:{...t,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return o(n=>r.request({document:St,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return o(n=>r.request({document:bt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return o(n=>r.request({document:It,variables:e,requestHeaders:{...t,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return o(n=>r.request({document:gt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return o(n=>r.request({document:Mt,variables:e,requestHeaders:{...t,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return o(n=>r.request({document:mt,variables:e,requestHeaders:{...t,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return o(n=>r.request({document:Rt,variables:e,requestHeaders:{...t,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return o(n=>r.request({document:At,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return o(n=>r.request({document:Pt,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return o(n=>r.request({document:Et,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return o(n=>r.request({document:Ct,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return o(n=>r.request({document:_t,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return o(n=>r.request({document:Dt,variables:e,requestHeaders:{...t,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return o(n=>r.request({document:ft,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return o(n=>r.request({document:Ut,variables:e,requestHeaders:{...t,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return o(n=>r.request({document:xt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return o(n=>r.request({document:vt,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return o(n=>r.request({document:Tt,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return o(n=>r.request({document:ht,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return o(n=>r.request({document:wt,variables:e,requestHeaders:{...t,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return o(n=>r.request({document:Ot,variables:e,requestHeaders:{...t,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return o(n=>r.request({document:Bt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return o(n=>r.request({document:qt,variables:e,requestHeaders:{...t,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:Lt,variables:e,requestHeaders:{...t,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return o(n=>r.request({document:Vt,variables:e,requestHeaders:{...t,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return o(n=>r.request({document:Nt,variables:e,requestHeaders:{...t,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return o(n=>r.request({document:Ft,variables:e,requestHeaders:{...t,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return o(n=>r.request({document:jt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return o(n=>r.request({document:kt,variables:e,requestHeaders:{...t,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return o(n=>r.request({document:zt,variables:e,requestHeaders:{...t,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return o(n=>r.request({document:Gt,variables:e,requestHeaders:{...t,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return o(n=>r.request({document:Ht,variables:e,requestHeaders:{...t,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return o(n=>r.request({document:Qt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return o(n=>r.request({document:$t,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return o(n=>r.request({document:Wt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return o(n=>r.request({document:Kt,variables:e,requestHeaders:{...t,...n},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return o(n=>r.request({document:Yt,variables:e,requestHeaders:{...t,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return o(n=>r.request({document:Xt,variables:e,requestHeaders:{...t,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return o(n=>r.request({document:Jt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return o(n=>r.request({document:Zt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return o(n=>r.request({document:ea,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStatsDetails","query",e)},widgetItem(e,t,a){return o(n=>r.request({document:ta,variables:e,requestHeaders:{...t,...n},signal:a}),"widgetItem","query",e)}}}var ie=require("@raycast/api");function se(r){return r.stateReason==="NOT_PLANNED"?{icon:{source:"skip.svg",tintColor:M.Color.SecondaryText},text:"Closed as not planned",color:M.Color.Purple}:r.stateReason==="COMPLETED"?{icon:{source:"issue-closed.svg",tintColor:M.Color.Purple},text:"Closed as completed",color:M.Color.Purple}:r.closed?{icon:{source:"issue-closed.svg",tintColor:M.Color.Purple},text:"Closed",color:M.Color.Purple}:{icon:{source:"issue-open.svg",tintColor:M.Color.Green},text:"Open",color:M.Color.Green}}var ue=[{title:"Newest",value:"sort:created-desc"},{title:"Oldest",value:"sort:created-asc"},{title:"Most Commented",value:"sort:comments-desc"},{title:"Least Commented",value:"sort:comments-asc"},{title:"Recently Updated",value:"sort:updated-desc"},{title:"Least Recently Updated",value:"sort:updated-asc"},{title:"Best Match",value:"sort:relevance-desc"},{title:"\u{1F44D}",value:"sort:reactions-+1-desc"},{title:"\u{1F44E}",value:"sort:reactions--1-desc"},{title:"\u{1F604}",value:"sort:reactions-smile-desc"},{title:"\u{1F389}",value:"sort:reactions-tada-desc"},{title:"\u{1F641}",value:"sort:reactions-thinking_face-desc"},{title:"\u2764\uFE0F",value:"sort:reactions-heart-desc"},{title:"\u{1F680}",value:"sort:reactions-rocket-desc"},{title:"\u{1F440}",value:"sort:reactions-eyes-desc"}],pe="sort:updated-desc";var ge=require("@raycast/utils");var le=require("@octokit/rest"),ye=require("@raycast/api"),ce=require("@raycast/utils"),de=require("graphql-request");var F=null,j=null,Se=null,na=(0,ye.getPreferenceValues)();function oa({token:r,type:o}){let e=o==="personal"?`token ${r}`:`bearer ${r}`;Se=r,F=oe(new de.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),j=new le.Octokit({auth:r})}var be=ce.OAuthService.github({personalAccessToken:na.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:oa});function Ie(){if(!F||!j)throw new Error("GitHub clients not initialized");return{github:F,octokit:j,token:Se}}var Me=(0,ge.withAccessToken)(be);var _e=require("@raycast/utils"),T=require("date-fns"),De=require("lodash");var me=require("@raycast/api");function Re(r,o,{suffix:e="s",withNumber:t=!1}={}){let a=`${o}${r!==1?e:""}`;return t?`${r} ${a}`:a}var k=require("node:child_process");var Ee=require("node:util"),y=require("@raycast/api"),ia=require("@raycast/utils");function Ae(r,o,e){if(e)return`repo:${e}`;let t=o.filter(Boolean);return r==="all"?"":r==="exclude"?t.map(a=>`-repo:${a}`).join(" "):t.map(a=>`repo:${a}`).join(" ")}var pr=[{title:"github.dev",baseUrl:"https://github.dev/",icon:{source:"github-dev.svg",tintColor:y.Color.PrimaryText},shortcut:y.Keyboard.Shortcut.Common.Open},{title:"VS Code for the Web",baseUrl:"https://vscode.dev/github/",icon:{source:"vscode.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"v"},Windows:{modifiers:["ctrl"],key:"v"}}},{title:"CodeSandbox",baseUrl:"https://codesandbox.io/s/github/",icon:{source:"codesandbox.svg",tintColor:y.Color.PrimaryText}},{title:"Replit",baseUrl:"https://replit.com/github/",icon:{source:"replit.svg",tintColor:y.Color.PrimaryText}},{title:"Gitpod",baseUrl:"https://gitpod.io/#https://github.com/",icon:{source:"gitpod.svg",tintColor:y.Color.PrimaryText}},{title:"Sourcegraph",baseUrl:"https://sourcegraph.com/github.com/",icon:{source:"sourcegraph.svg",tintColor:y.Color.PrimaryText},shortcut:{macOS:{modifiers:["cmd"],key:"s"},Windows:{modifiers:["ctrl"],key:"s"}}},{title:"DeepWiki",baseUrl:"https://deepwiki.com/",icon:{source:"deepwiki.png"},shortcut:{macOS:{modifiers:["cmd"],key:"d"},Windows:{modifiers:["ctrl"],key:"d"}}},{title:"VS Code Remote Repositories",baseUrl:"vscode://GitHub.remotehub/open?url=https://github.com/",icon:{source:"vscode.svg",tintColor:y.Color.PrimaryText}}];var sa=[{title:"Relevance",value:""},{title:"Last Update",value:"sort:updated-desc"},{title:"Name",value:"sort:name-asc"},{title:"Stars",value:"sort:stars-desc"},{title:"Forks",value:"sort:forks-desc"}],ua=[{title:"Last Pushed",value:"pushed_at:desc"},{title:"Name",value:"name:asc"},{title:"Stars",value:"stargazers:desc"}],pa=[{title:"Recently Starred",value:"starred_at:desc"},{title:"Oldest Starred",value:"starred_at:asc"}],lr=sa[0].value,yr=ua[0].value,cr=pa[0].value;var dr=(0,Ee.promisify)(k.execFile);var D="\x1B",Pe="\x07",Sr=new RegExp(`${D}][^${Pe}${D}]*(?:${Pe}|${D}\\\\)`,"g"),br=new RegExp(`${D}\\[[0-9;?]*[A-Za-z]`,"g"),Ir=new RegExp(`${D}\\([0-9A-Za-z]`,"g");function Ce(r,o,e){return Ae(r,o,e)}function fe({sortQuery:r,repository:o,showCreated:e,showAssigned:t,showMentioned:a,showRecentlyClosed:n,filterMode:m,repositoryList:h}){let{github:w}=Ie(),{data:g,...f}=(0,_e.useCachedPromise)(async(p,O,Te,G,H,B,he,we)=>{let Oe=`updated:>${(0,T.format)((0,T.subDays)(Date.now(),60),"yyyy-MM-dd")}`,Be=Ce(he,we,p);return(await Promise.all([...Te?["is:issue author:@me archived:false is:open"]:[],...B?["is:issue author:@me archived:false is:closed"]:[],...G?["is:issue assignee:@me archived:false is:open"]:[],...G&&B?["is:issue assignee:@me archived:false is:closed"]:[],...H?["is:issue mentions:@me archived:false is:open"]:[],...H&&B?["is:issue mentions:@me archived:false is:closed"]:[]].map(q=>w.searchIssues({query:`${q} ${O} ${Oe} ${Be}`,numberOfItems:20})))).map(q=>q.search.nodes)},[o,r,e,t,a,n,m,h]),U,P,S,c,x,z;if(g){let p=0;e&&(U=g[p++]),n&&(P=g[p++]),t&&(S=g[p++],n&&(c=g[p++])),a&&(x=g[p++],n&&(z=g[p++]))}let ve=(0,De.uniqBy)([...P||[],...c||[],...z||[]],"id");return{data:[{title:"Created",issues:U},{title:"Assigned",issues:S},{title:"Mentioned",issues:x},{title:"Recently Closed",issues:ve}].filter(p=>p.issues&&p.issues.length>0).map(p=>{let O=Re(p.issues?.length??0,"issue",{withNumber:!0});return{...p,subtitle:O}}),...f}}var d=require("react/jsx-runtime");async function Ue(){return(0,u.launchCommand)({name:"my-issues",type:u.LaunchType.UserInitiated})}function la(){return X({name:"maxitems"})}function ya(){let[r,o]=(0,xe.useCachedState)("sort-query",pe,{cacheNamespace:"github-my-issue-menu"}),{showtext:e,showCreated:t,showAssigned:a,showMentioned:n,showRecentlyClosed:m,useUnreadIndicator:h,repositoryFilterMode:w,repositoryList:g}=(0,u.getPreferenceValues)(),{data:f,isLoading:U}=fe({repository:null,sortQuery:r,showCreated:t,showAssigned:a,showMentioned:n,showRecentlyClosed:m,filterMode:w,repositoryList:g?.split(",").map(S=>S.trim())||[]}),P=f?.reduce((S,c)=>S+(c.issues??[]).length,0);return(0,d.jsxs)(K,{title:e?`${P}`:void 0,icon:{source:`issue-open${h&&P>0?"-unread":""}.svg`,tintColor:u.Color.PrimaryText},isLoading:U,children:[f?.map(S=>(0,d.jsx)(L,{title:S.title,maxChildren:la(),moreElement:c=>(0,d.jsx)(A,{title:`... ${c} more`,onAction:()=>Ue()}),emptyElement:(0,d.jsx)(A,{title:"No Issues"}),children:S.issues?.map(c=>{let x=se(c);return(0,d.jsx)(A,{title:`#${c.number} ${c.title}`,icon:{source:x.icon.source,tintColor:u.Color.PrimaryText},onAction:()=>(0,u.open)(c.url)},c.id)})},S.title)),(0,d.jsxs)(L,{children:[(0,d.jsx)(A,{title:"Open My Issues",icon:u.Icon.AppWindowList,shortcut:u.Keyboard.Shortcut.Common.Open,onAction:()=>Ue()}),(0,d.jsx)(Z,{sortQuery:r,setSortQuery:o,data:ue}),(0,d.jsx)(Y,{})]})]})}var ca=Me(ya);
