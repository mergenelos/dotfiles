"use strict";var Me=Object.create;var E=Object.defineProperty;var me=Object.getOwnPropertyDescriptor;var Re=Object.getOwnPropertyNames;var Ae=Object.getPrototypeOf,Pe=Object.prototype.hasOwnProperty;var Ee=(o,r)=>{for(var e in r)E(o,e,{get:r[e],enumerable:!0})},q=(o,r,e,t)=>{if(r&&typeof r=="object"||typeof r=="function")for(let a of Re(r))!Pe.call(o,a)&&a!==e&&E(o,a,{get:()=>r[a],enumerable:!(t=me(r,a))||t.enumerable});return o};var V=(o,r,e)=>(e=o!=null?Me(Ae(o)):{},q(r||!o||!o.__esModule?E(e,"default",{value:o,enumerable:!0}):e,o)),Ce=o=>q(E({},"__esModule",{value:!0}),o);var zt={};Ee(zt,{default:()=>kt});module.exports=Ce(zt);var P=require("@raycast/api"),Se=require("@raycast/utils"),de=require("lodash"),w=require("react");var p=require("@raycast/api"),k=require("date-fns");var y=require("date-fns"),D=[{title:"Latest Activity",value:"sort:latest"},{title:"Date Created",value:"sort:date_created"},{title:"Top: Past Day",value:"sort:top created:>=1d"},{title:"Top: Past Week",value:"sort:top created:>=1w"},{title:"Top: Past Month",value:"sort:top created:>=1m"},{title:"Top: Past Year",value:"sort:top created:>=1y"},{title:"Top: All",value:"sort:top"}],L=D[0].value,N=o=>{let r=new Date,e,t=o.match(/sort:top created:>=(\d+)([dwmy])/);if(!t)return o;let a=parseInt(t[1],10);switch(t[2]){case"d":e=(0,y.subDays)(r,a);break;case"w":e=(0,y.subWeeks)(r,a);break;case"m":e=(0,y.subMonths)(r,a);break;case"y":e=(0,y.subYears)(r,a);break;default:throw new Error("Unsupported time unit")}return`sort:top created:>=${(0,y.format)(e,"yyyy-MM-dd")}`};var g=require("@raycast/api");function _(o){return o?{icon:{source:o.avatarUrl??g.Icon.Person,mask:g.Image.Mask.Circle},text:(o.name?o.name:o.login)??"-"}:{icon:g.Icon.Person,text:"Unknown"}}var s=require("@raycast/api"),c=require("react/jsx-runtime"),j=({sortQuery:o,setSortQuery:r,data:e})=>r?(0,c.jsxs)(s.ActionPanel.Submenu,{title:"Sort by",icon:s.Icon.ArrowUp,shortcut:s.Keyboard.Shortcut.Common.Duplicate,children:[e.filter(({value:t})=>!t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,c.jsx)(F,{title:t,value:a,sortQuery:o??"",setSortQuery:r},a||"relevance")),e.some(({value:t})=>t.startsWith("sort:reaction"))&&(0,c.jsx)(s.ActionPanel.Section,{title:"Most Reactions",children:e.filter(({value:t})=>t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,c.jsx)(F,{title:t,value:a,sortQuery:o??"",setSortQuery:r},a))})]}):(0,c.jsx)(c.Fragment,{}),F=({title:o,value:r,sortQuery:e,setSortQuery:t})=>(0,c.jsx)(s.Action,{title:o,icon:e===r?{source:s.Icon.CheckCircle,tintColor:s.Color.Green}:s.Icon.Circle,onAction:()=>t(r)});var b=require("react/jsx-runtime");function De(o){let r=o.category?.name?`Category: ${o.category?.name}`:"Unknown",e=o.category?.emojiHTML;if(!e)return{value:{source:o.repository?.owner?.avatarUrl},tooltip:r};let a=(()=>{let n=/fallback-src="(.*)"/,l=e.match(n);if(l)return l[1]})();return a&&{value:{source:a},tooltip:r}}function z(o){let r=o.discussion,e=_(r.author);return(0,b.jsx)(p.List.Item,{icon:De(r),title:r.title,subtitle:r.repository?.nameWithOwner,accessories:[{icon:r.answer?{source:p.Icon.Checkmark,tintColor:p.Color.Green}:void 0,tooltip:r.answer?"Answered":void 0},{icon:p.Icon.ArrowUp,text:`${r.upvoteCount}`,tooltip:`${r.upvoteCount} Upvotes`},{text:r.comments?`${r.comments.totalCount}`:void 0,icon:r.comments?p.Icon.SpeechBubble:void 0,tooltip:r.comments?`Comments: ${r.comments.totalCount}`:void 0},...r.publishedAt?[{date:new Date(r.publishedAt),tooltip:(0,k.format)(new Date(r.publishedAt),"EEEE d MMMM yyyy 'at' HH:mm")}]:[],{icon:e.icon,tooltip:e.text}],actions:(0,b.jsxs)(p.ActionPanel,{children:[(0,b.jsx)(p.Action.OpenInBrowser,{url:r.url}),(0,b.jsx)(p.ActionPanel.Section,{children:(0,b.jsx)(j,{data:D,...o})})]})})}var u=require("@raycast/api");function U(o){return[...o.userLogin?[`user:${o.userLogin}`]:[],...(o.orgLogins??[]).filter(e=>!!e).map(e=>`org:${e}`)].join(" ")}var ae=require("@raycast/utils");var Y=require("@octokit/rest"),X=require("@raycast/api"),J=require("@raycast/utils"),Z=require("graphql-request");var i=V(require("graphql-tag")),M=i.default`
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
`,_e=i.default`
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
  ${M}
`,S=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,m=i.default`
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
  ${S}
`,R=i.default`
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
  ${m}
  ${M}
  ${S}
`,Ue=i.default`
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
  ${m}
  ${M}
  ${S}
`,G=i.default`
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
`,H=i.default`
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
`,Q=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,fe=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,$=i.default`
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
  ${m}
  ${fe}
`,f=i.default`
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
  ${M}
  ${m}
  ${S}
`,xe=i.default`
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
  ${M}
  ${m}
  ${S}
`,ve=i.default`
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
`,W=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,x=i.default`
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
`,Te=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,he=i.default`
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
`,we=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Be=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Oe=i.default`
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
  ${_e}
`,qe=i.default`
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
`,Ve=i.default`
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
  ${S}
`,Le=i.default`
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
`,Ne=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Ue}
`,Fe=i.default`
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
  ${R}
`,je=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${R}
`,ke=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,ze=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Ge=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,He=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Qe=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,$e=i.default`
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
  ${R}
`,We=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${G}
`,Ke=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${H}
`,Ye=i.default`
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
  ${G}
  ${H}
`,Xe=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Q}
`,Je=i.default`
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
  ${Q}
`,Ze=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,et=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${$}
`,tt=i.default`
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
  ${f}
`,at=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${xe}
`,rt=i.default`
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
  ${S}
`,nt=i.default`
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
`,ot=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${ve}
`,it=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ut=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,st=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,pt=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,lt=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,yt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,ct=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,St=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,dt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,It=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,bt=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,gt=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Mt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,mt=i.default`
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
`,Rt=i.default`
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
  ${f}
`,At=i.default`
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
  ${x}
`,Pt=i.default`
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
  ${x}
`,Et=i.default`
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
`,Ct=i.default`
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
`,Dt=i.default`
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
  ${W}
  ${S}
`,_t=i.default`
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
  ${W}
`,Ut=i.default`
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
  ${R}
`,ft=i.default`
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
  ${Te}
`,xt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,vt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Tt=i.default`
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
  ${x}
`,ht=i.default`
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
  ${S}
  ${$}
`,wt=i.default`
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
  ${S}
`,Bt=i.default`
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
`,Ot=i.default`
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
  ${f}
  ${R}
`,qt=(o,r,e,t)=>o();function K(o,r=qt){return{createLinkedBranch(e,t,a){return r(n=>o.request({document:he,variables:e,requestHeaders:{...t,...n},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return r(n=>o.request({document:we,variables:e,requestHeaders:{...t,...n},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return r(n=>o.request({document:Be,variables:e,requestHeaders:{...t,...n},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return r(n=>o.request({document:Oe,variables:e,requestHeaders:{...t,...n},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return r(n=>o.request({document:qe,variables:e,requestHeaders:{...t,...n},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return r(n=>o.request({document:Ve,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return r(n=>o.request({document:Le,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return r(n=>o.request({document:Ne,variables:e,requestHeaders:{...t,...n},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return r(n=>o.request({document:Fe,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return r(n=>o.request({document:je,variables:e,requestHeaders:{...t,...n},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return r(n=>o.request({document:ke,variables:e,requestHeaders:{...t,...n},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return r(n=>o.request({document:ze,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return r(n=>o.request({document:Ge,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return r(n=>o.request({document:He,variables:e,requestHeaders:{...t,...n},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return r(n=>o.request({document:Qe,variables:e,requestHeaders:{...t,...n},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return r(n=>o.request({document:$e,variables:e,requestHeaders:{...t,...n},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return r(n=>o.request({document:We,variables:e,requestHeaders:{...t,...n},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return r(n=>o.request({document:Ke,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return r(n=>o.request({document:Ye,variables:e,requestHeaders:{...t,...n},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return r(n=>o.request({document:Xe,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return r(n=>o.request({document:Je,variables:e,requestHeaders:{...t,...n},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return r(n=>o.request({document:Ze,variables:e,requestHeaders:{...t,...n},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return r(n=>o.request({document:et,variables:e,requestHeaders:{...t,...n},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return r(n=>o.request({document:tt,variables:e,requestHeaders:{...t,...n},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return r(n=>o.request({document:at,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return r(n=>o.request({document:rt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return r(n=>o.request({document:nt,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return r(n=>o.request({document:ot,variables:e,requestHeaders:{...t,...n},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return r(n=>o.request({document:it,variables:e,requestHeaders:{...t,...n},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return r(n=>o.request({document:ut,variables:e,requestHeaders:{...t,...n},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return r(n=>o.request({document:st,variables:e,requestHeaders:{...t,...n},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return r(n=>o.request({document:pt,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return r(n=>o.request({document:lt,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return r(n=>o.request({document:yt,variables:e,requestHeaders:{...t,...n},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return r(n=>o.request({document:ct,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return r(n=>o.request({document:St,variables:e,requestHeaders:{...t,...n},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return r(n=>o.request({document:dt,variables:e,requestHeaders:{...t,...n},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return r(n=>o.request({document:It,variables:e,requestHeaders:{...t,...n},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return r(n=>o.request({document:bt,variables:e,requestHeaders:{...t,...n},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return r(n=>o.request({document:gt,variables:e,requestHeaders:{...t,...n},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return r(n=>o.request({document:Mt,variables:e,requestHeaders:{...t,...n},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return r(n=>o.request({document:mt,variables:e,requestHeaders:{...t,...n},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return r(n=>o.request({document:Rt,variables:e,requestHeaders:{...t,...n},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return r(n=>o.request({document:At,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return r(n=>o.request({document:Pt,variables:e,requestHeaders:{...t,...n},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return r(n=>o.request({document:Et,variables:e,requestHeaders:{...t,...n},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return r(n=>o.request({document:Ct,variables:e,requestHeaders:{...t,...n},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return r(n=>o.request({document:Dt,variables:e,requestHeaders:{...t,...n},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return r(n=>o.request({document:_t,variables:e,requestHeaders:{...t,...n},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return r(n=>o.request({document:Ut,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return r(n=>o.request({document:ft,variables:e,requestHeaders:{...t,...n},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return r(n=>o.request({document:xt,variables:e,requestHeaders:{...t,...n},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return r(n=>o.request({document:vt,variables:e,requestHeaders:{...t,...n},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return r(n=>o.request({document:Tt,variables:e,requestHeaders:{...t,...n},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return r(n=>o.request({document:ht,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return r(n=>o.request({document:wt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return r(n=>o.request({document:Bt,variables:e,requestHeaders:{...t,...n},signal:a}),"getViewerStatsDetails","query",e)},widgetItem(e,t,a){return r(n=>o.request({document:Ot,variables:e,requestHeaders:{...t,...n},signal:a}),"widgetItem","query",e)}}}var v=null,T=null,ee=null,Vt=(0,X.getPreferenceValues)();function Lt({token:o,type:r}){let e=r==="personal"?`token ${o}`:`bearer ${o}`;ee=o,v=K(new Z.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),T=new Y.Octokit({auth:o})}var te=J.OAuthService.github({personalAccessToken:Vt.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:Lt});function C(){if(!v||!T)throw new Error("GitHub clients not initialized");return{github:v,octokit:T,token:ee}}function re(){let{github:o}=C(),{data:r}=(0,ae.useCachedPromise)(async()=>(await o.getViewer()).viewer);return r}var d=require("react/jsx-runtime");function h(o){let r=re(),e=r?.organizations?.nodes?.filter(n=>n!=null)??[],t=e.map(n=>n.login),a=e.length>1;return(0,d.jsxs)(u.List.Dropdown,{tooltip:"Filter Repositories",onChange:o.onFilterChange,storeValue:!0,children:[(0,d.jsxs)(u.List.Dropdown.Section,{children:[(0,d.jsx)(u.List.Dropdown.Item,{title:"All Repositories",icon:u.Icon.List,value:""}),r&&e.length>0?(0,d.jsx)(u.List.Dropdown.Item,{title:"My Repositories",icon:u.Icon.Person,value:U({userLogin:r.login,orgLogins:t})}):null,a?(0,d.jsx)(u.List.Dropdown.Item,{title:"My Organizations",icon:u.Icon.Building,value:U({orgLogins:t})}):null]}),(0,d.jsxs)(u.List.Dropdown.Section,{children:[r?(0,d.jsx)(u.List.Dropdown.Item,{icon:{source:r.avatarUrl??u.Icon.PersonCircle,mask:u.Image.Mask.Circle},title:r.login,value:`user:${r.login}`}):null,e.map(n=>(0,d.jsx)(u.List.Dropdown.Item,{icon:{source:n.avatarUrl??u.Icon.PersonCircle,mask:u.Image.Mask.Circle},title:n.login,value:`org:${n.login}`},n.login))]})]})}var ne=require("@raycast/api");function oe(o){return[...new Map(o.map(r=>[r.id,r])).values()]}function ie(o){return o?.filter(r=>typeof r=="object"&&r!==null&&"id"in r)??[]}var ue=require("@raycast/utils");var se=(0,ue.withAccessToken)(te);var ye=require("@raycast/utils");var I=require("@raycast/api"),Nt=V(require("react")),le=require("react/jsx-runtime");function Ft(o){let r=o.min||1,e=o.max||100,t=o.default||10,n=(0,I.getPreferenceValues)()[o.name]||"",l=Number(n);return isNaN(l)||l<r||l>e?t:l}function pe(){return Math.min(Ft({name:"numberOfResults",default:50}),25)}function ce(o){let{github:r}=C();return(0,ye.useCachedPromise)(e=>async({cursor:t})=>{let a=await r.searchDiscussions({query:e,numberOfItems:pe(),after:t});return{data:ie(a.searchDiscussions.nodes),hasMore:a.searchDiscussions.pageInfo.hasNextPage,cursor:a.searchDiscussions.pageInfo.endCursor??void 0}},[o])}var A=require("react/jsx-runtime");function jt(){let{defaultSearchTerms:o}=(0,P.getPreferenceValues)(),[r,e]=(0,w.useState)((0,de.trim)(o)+" "),[t,a]=(0,w.useState)(null),[n,l]=(0,Se.useCachedState)("sort-query",L,{cacheNamespace:"github-search-discussion"}),{data:Ie,isLoading:be,pagination:ge}=ce(`${t} ${N(n)} ${r}`),B=oe(Ie??[]);return(0,A.jsx)(P.List,{isLoading:be,onSearchTextChange:e,searchText:r,searchBarAccessory:(0,A.jsx)(h,{onFilterChange:a}),throttle:!0,pagination:ge,children:(0,A.jsx)(P.List.Section,{title:r.length>0?"Found Discussions":"Recent Discussions",subtitle:`${B.length}`,children:B.map(O=>(0,A.jsx)(z,{discussion:O,sortQuery:n,setSortQuery:l},O.id))})})}var kt=se(jt);
