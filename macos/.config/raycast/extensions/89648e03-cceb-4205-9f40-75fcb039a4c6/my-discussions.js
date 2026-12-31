"use strict";var se=Object.create;var m=Object.defineProperty;var pe=Object.getOwnPropertyDescriptor;var le=Object.getOwnPropertyNames;var ye=Object.getPrototypeOf,ce=Object.prototype.hasOwnProperty;var Se=(o,n)=>{for(var e in n)m(o,e,{get:n[e],enumerable:!0})},v=(o,n,e,t)=>{if(n&&typeof n=="object"||typeof n=="function")for(let a of le(n))!ce.call(o,a)&&a!==e&&m(o,a,{get:()=>n[a],enumerable:!(t=pe(n,a))||t.enumerable});return o};var T=(o,n,e)=>(e=o!=null?se(ye(o)):{},v(n||!o||!o.__esModule?m(e,"default",{value:o,enumerable:!0}):e,o)),de=o=>v(m({},"__esModule",{value:!0}),o);var wt={};Se(wt,{default:()=>ht});module.exports=de(wt);var U=require("@raycast/api"),ie=require("@raycast/utils"),ue=require("react");var s=require("@raycast/api"),q=require("date-fns");var l=require("date-fns"),A=[{title:"Latest Activity",value:"sort:latest"},{title:"Date Created",value:"sort:date_created"},{title:"Top: Past Day",value:"sort:top created:>=1d"},{title:"Top: Past Week",value:"sort:top created:>=1w"},{title:"Top: Past Month",value:"sort:top created:>=1m"},{title:"Top: Past Year",value:"sort:top created:>=1y"},{title:"Top: All",value:"sort:top"}],h=A[0].value,w=o=>{let n=new Date,e,t=o.match(/sort:top created:>=(\d+)([dwmy])/);if(!t)return o;let a=parseInt(t[1],10);switch(t[2]){case"d":e=(0,l.subDays)(n,a);break;case"w":e=(0,l.subWeeks)(n,a);break;case"m":e=(0,l.subMonths)(n,a);break;case"y":e=(0,l.subYears)(n,a);break;default:throw new Error("Unsupported time unit")}return`sort:top created:>=${(0,l.format)(e,"yyyy-MM-dd")}`};var I=require("@raycast/api");function P(o){return o?{icon:{source:o.avatarUrl??I.Icon.Person,mask:I.Image.Mask.Circle},text:(o.name?o.name:o.login)??"-"}:{icon:I.Icon.Person,text:"Unknown"}}var u=require("@raycast/api"),y=require("react/jsx-runtime"),O=({sortQuery:o,setSortQuery:n,data:e})=>n?(0,y.jsxs)(u.ActionPanel.Submenu,{title:"Sort by",icon:u.Icon.ArrowUp,shortcut:u.Keyboard.Shortcut.Common.Duplicate,children:[e.filter(({value:t})=>!t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,y.jsx)(B,{title:t,value:a,sortQuery:o??"",setSortQuery:n},a||"relevance")),e.some(({value:t})=>t.startsWith("sort:reaction"))&&(0,y.jsx)(u.ActionPanel.Section,{title:"Most Reactions",children:e.filter(({value:t})=>t.startsWith("sort:reaction")).map(({title:t,value:a})=>(0,y.jsx)(B,{title:t,value:a,sortQuery:o??"",setSortQuery:n},a))})]}):(0,y.jsx)(y.Fragment,{}),B=({title:o,value:n,sortQuery:e,setSortQuery:t})=>(0,y.jsx)(u.Action,{title:o,icon:e===n?{source:u.Icon.CheckCircle,tintColor:u.Color.Green}:u.Icon.Circle,onAction:()=>t(n)});var d=require("react/jsx-runtime");function Ie(o){let n=o.category?.name?`Category: ${o.category?.name}`:"Unknown",e=o.category?.emojiHTML;if(!e)return{value:{source:o.repository?.owner?.avatarUrl},tooltip:n};let a=(()=>{let r=/fallback-src="(.*)"/,p=e.match(r);if(p)return p[1]})();return a&&{value:{source:a},tooltip:n}}function V(o){let n=o.discussion,e=P(n.author);return(0,d.jsx)(s.List.Item,{icon:Ie(n),title:n.title,subtitle:n.repository?.nameWithOwner,accessories:[{icon:n.answer?{source:s.Icon.Checkmark,tintColor:s.Color.Green}:void 0,tooltip:n.answer?"Answered":void 0},{icon:s.Icon.ArrowUp,text:`${n.upvoteCount}`,tooltip:`${n.upvoteCount} Upvotes`},{text:n.comments?`${n.comments.totalCount}`:void 0,icon:n.comments?s.Icon.SpeechBubble:void 0,tooltip:n.comments?`Comments: ${n.comments.totalCount}`:void 0},...n.publishedAt?[{date:new Date(n.publishedAt),tooltip:(0,q.format)(new Date(n.publishedAt),"EEEE d MMMM yyyy 'at' HH:mm")}]:[],{icon:e.icon,tooltip:e.text}],actions:(0,d.jsxs)(s.ActionPanel,{children:[(0,d.jsx)(s.Action.OpenInBrowser,{url:n.url}),(0,d.jsx)(s.ActionPanel.Section,{children:(0,d.jsx)(O,{data:A,...o})})]})})}var G=require("@raycast/api");var i=T(require("graphql-tag")),b=i.default`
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
`,be=i.default`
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
  ${b}
`,c=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,g=i.default`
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
  ${c}
`,M=i.default`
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
  ${g}
  ${b}
  ${c}
`,ge=i.default`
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
  ${g}
  ${b}
  ${c}
`,L=i.default`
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
`,N=i.default`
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
`,F=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,Me=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,j=i.default`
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
  ${g}
  ${Me}
`,E=i.default`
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
  ${b}
  ${g}
  ${c}
`,me=i.default`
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
  ${b}
  ${g}
  ${c}
`,Re=i.default`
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
`,k=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,C=i.default`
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
`,Ae=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,Pe=i.default`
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
`,Ee=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Ce=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,De=i.default`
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
  ${be}
`,_e=i.default`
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
`,Ue=i.default`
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
  ${c}
`,fe=i.default`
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
`,xe=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${ge}
`,ve=i.default`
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
  ${M}
`,Te=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${M}
`,he=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,we=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,Be=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Oe=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,qe=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Ve=i.default`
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
  ${M}
`,Le=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${L}
`,Ne=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${N}
`,Fe=i.default`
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
  ${L}
  ${N}
`,je=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${F}
`,ke=i.default`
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
  ${F}
`,ze=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,Ge=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${j}
`,He=i.default`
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
  ${E}
`,Qe=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${me}
`,$e=i.default`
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
  ${c}
`,We=i.default`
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
`,Ke=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Re}
`,Ye=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Xe=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Je=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Ze=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,et=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,tt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,at=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,rt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,nt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,ot=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,it=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,ut=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,st=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,pt=i.default`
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
`,lt=i.default`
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
  ${E}
`,yt=i.default`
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
  ${C}
`,ct=i.default`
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
  ${C}
`,St=i.default`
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
`,dt=i.default`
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
`,It=i.default`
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
  ${k}
  ${c}
`,bt=i.default`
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
  ${k}
`,gt=i.default`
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
  ${M}
`,Mt=i.default`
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
  ${Ae}
`,mt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Rt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,At=i.default`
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
  ${C}
`,Pt=i.default`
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
  ${c}
  ${j}
`,Et=i.default`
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
  ${c}
`,Ct=i.default`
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
`,Dt=i.default`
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
  ${E}
  ${M}
`,_t=(o,n,e,t)=>o();function z(o,n=_t){return{createLinkedBranch(e,t,a){return n(r=>o.request({document:Pe,variables:e,requestHeaders:{...t,...r},signal:a}),"createLinkedBranch","mutation",e)},createRef(e,t,a){return n(r=>o.request({document:Ee,variables:e,requestHeaders:{...t,...r},signal:a}),"createRef","mutation",e)},deleteLinkedBranch(e,t,a){return n(r=>o.request({document:Ce,variables:e,requestHeaders:{...t,...r},signal:a}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,a){return n(r=>o.request({document:De,variables:e,requestHeaders:{...t,...r},signal:a}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,a){return n(r=>o.request({document:_e,variables:e,requestHeaders:{...t,...r},signal:a}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,a){return n(r=>o.request({document:Ue,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,a){return n(r=>o.request({document:fe,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,a){return n(r=>o.request({document:xe,variables:e,requestHeaders:{...t,...r},signal:a}),"issueDetails","query",e)},searchIssues(e,t,a){return n(r=>o.request({document:ve,variables:e,requestHeaders:{...t,...r},signal:a}),"searchIssues","query",e)},issueByNumber(e,t,a){return n(r=>o.request({document:Te,variables:e,requestHeaders:{...t,...r},signal:a}),"issueByNumber","query",e)},closeIssue(e,t,a){return n(r=>o.request({document:he,variables:e,requestHeaders:{...t,...r},signal:a}),"closeIssue","mutation",e)},reopenIssue(e,t,a){return n(r=>o.request({document:we,variables:e,requestHeaders:{...t,...r},signal:a}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,a){return n(r=>o.request({document:Be,variables:e,requestHeaders:{...t,...r},signal:a}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,a){return n(r=>o.request({document:Oe,variables:e,requestHeaders:{...t,...r},signal:a}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,a){return n(r=>o.request({document:qe,variables:e,requestHeaders:{...t,...r},signal:a}),"addIssueToProject","mutation",e)},createIssue(e,t,a){return n(r=>o.request({document:Ve,variables:e,requestHeaders:{...t,...r},signal:a}),"createIssue","mutation",e)},searchIssueMentions(e,t,a){return n(r=>o.request({document:Le,variables:e,requestHeaders:{...t,...r},signal:a}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,a){return n(r=>o.request({document:Ne,variables:e,requestHeaders:{...t,...r},signal:a}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,a){return n(r=>o.request({document:Fe,variables:e,requestHeaders:{...t,...r},signal:a}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,a){return n(r=>o.request({document:je,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,a){return n(r=>o.request({document:ke,variables:e,requestHeaders:{...t,...r},signal:a}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,a){return n(r=>o.request({document:ze,variables:e,requestHeaders:{...t,...r},signal:a}),"changeProjectStatus","mutation",e)},projectDetails(e,t,a){return n(r=>o.request({document:Ge,variables:e,requestHeaders:{...t,...r},signal:a}),"projectDetails","query",e)},searchPullRequests(e,t,a){return n(r=>o.request({document:He,variables:e,requestHeaders:{...t,...r},signal:a}),"searchPullRequests","query",e)},pullRequestDetails(e,t,a){return n(r=>o.request({document:Qe,variables:e,requestHeaders:{...t,...r},signal:a}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,a){return n(r=>o.request({document:$e,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,a){return n(r=>o.request({document:We,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,a){return n(r=>o.request({document:Ke,variables:e,requestHeaders:{...t,...r},signal:a}),"pullRequestCommits","query",e)},closePullRequest(e,t,a){return n(r=>o.request({document:Ye,variables:e,requestHeaders:{...t,...r},signal:a}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,a){return n(r=>o.request({document:Xe,variables:e,requestHeaders:{...t,...r},signal:a}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,a){return n(r=>o.request({document:Je,variables:e,requestHeaders:{...t,...r},signal:a}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,a){return n(r=>o.request({document:Ze,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,a){return n(r=>o.request({document:et,variables:e,requestHeaders:{...t,...r},signal:a}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,a){return n(r=>o.request({document:tt,variables:e,requestHeaders:{...t,...r},signal:a}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,a){return n(r=>o.request({document:at,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestToProject","mutation",e)},requestReview(e,t,a){return n(r=>o.request({document:rt,variables:e,requestHeaders:{...t,...r},signal:a}),"requestReview","mutation",e)},mergePullRequest(e,t,a){return n(r=>o.request({document:nt,variables:e,requestHeaders:{...t,...r},signal:a}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,a){return n(r=>o.request({document:ot,variables:e,requestHeaders:{...t,...r},signal:a}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,a){return n(r=>o.request({document:it,variables:e,requestHeaders:{...t,...r},signal:a}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,a){return n(r=>o.request({document:ut,variables:e,requestHeaders:{...t,...r},signal:a}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,a){return n(r=>o.request({document:st,variables:e,requestHeaders:{...t,...r},signal:a}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,a){return n(r=>o.request({document:pt,variables:e,requestHeaders:{...t,...r},signal:a}),"createPullRequest","mutation",e)},initPullRequest(e,t,a){return n(r=>o.request({document:lt,variables:e,requestHeaders:{...t,...r},signal:a}),"initPullRequest","mutation",e)},searchRepositories(e,t,a){return n(r=>o.request({document:yt,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositories","query",e)},myLatestRepositories(e,t,a){return n(r=>o.request({document:ct,variables:e,requestHeaders:{...t,...r},signal:a}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,a){return n(r=>o.request({document:St,variables:e,requestHeaders:{...t,...r},signal:a}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,a){return n(r=>o.request({document:dt,variables:e,requestHeaders:{...t,...r},signal:a}),"commentsForPullRequest","query",e)},dataForRepository(e,t,a){return n(r=>o.request({document:It,variables:e,requestHeaders:{...t,...r},signal:a}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,a){return n(r=>o.request({document:bt,variables:e,requestHeaders:{...t,...r},signal:a}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,a){return n(r=>o.request({document:gt,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryIssues","query",e)},repositoryReleases(e,t,a){return n(r=>o.request({document:Mt,variables:e,requestHeaders:{...t,...r},signal:a}),"repositoryReleases","query",e)},addStar(e,t,a){return n(r=>o.request({document:mt,variables:e,requestHeaders:{...t,...r},signal:a}),"addStar","mutation",e)},removeStar(e,t,a){return n(r=>o.request({document:Rt,variables:e,requestHeaders:{...t,...r},signal:a}),"removeStar","mutation",e)},myStarredRepositories(e,t,a){return n(r=>o.request({document:At,variables:e,requestHeaders:{...t,...r},signal:a}),"myStarredRepositories","query",e)},getViewer(e,t,a){return n(r=>o.request({document:Pt,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewer","query",e)},getViewerStats(e,t,a){return n(r=>o.request({document:Et,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,a){return n(r=>o.request({document:Ct,variables:e,requestHeaders:{...t,...r},signal:a}),"getViewerStatsDetails","query",e)},widgetItem(e,t,a){return n(r=>o.request({document:Dt,variables:e,requestHeaders:{...t,...r},signal:a}),"widgetItem","query",e)}}}function H(o){return[...new Map(o.map(n=>[n.id,n])).values()]}function Q(o){return o?.filter(n=>typeof n=="object"&&n!==null&&"id"in n)??[]}var ee=require("@raycast/utils");var $=require("@octokit/rest"),W=require("@raycast/api"),K=require("@raycast/utils"),Y=require("graphql-request");var D=null,_=null,X=null,Ut=(0,W.getPreferenceValues)();function ft({token:o,type:n}){let e=n==="personal"?`token ${o}`:`bearer ${o}`;X=o,D=z(new Y.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),_=new $.Octokit({auth:o})}var J=K.OAuthService.github({personalAccessToken:Ut.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:ft});function Z(){if(!D||!_)throw new Error("GitHub clients not initialized");return{github:D,octokit:_,token:X}}var te=(0,ee.withAccessToken)(J);var ne=require("@raycast/utils");var S=require("@raycast/api"),xt=T(require("react")),re=require("react/jsx-runtime");function vt(o){let n=o.min||1,e=o.max||100,t=o.default||10,r=(0,S.getPreferenceValues)()[o.name]||"",p=Number(r);return isNaN(p)||p<n||p>e?t:p}function ae(){return Math.min(vt({name:"numberOfResults",default:50}),25)}function oe(o){let{github:n}=Z();return(0,ne.useCachedPromise)(e=>async({cursor:t})=>{let a=await n.searchDiscussions({query:e,numberOfItems:ae(),after:t});return{data:Q(a.searchDiscussions.nodes),hasMore:a.searchDiscussions.pageInfo.hasNextPage,cursor:a.searchDiscussions.pageInfo.endCursor??void 0}},[o])}var R=require("react/jsx-runtime");function Tt(){let[o,n]=(0,ue.useState)(""),[e,t]=(0,ie.useCachedState)("sort-query",h,{cacheNamespace:"github-my-discussion"}),{data:a,isLoading:r,pagination:p}=oe(`author:@me ${w(e)} ${o}`),f=H(a??[]);return(0,R.jsx)(U.List,{isLoading:r,onSearchTextChange:n,throttle:!0,pagination:p,children:(0,R.jsx)(U.List.Section,{title:o.length>0?"Found Discussions":"Your Discussions",subtitle:`${f.length}`,children:f.map(x=>(0,R.jsx)(V,{discussion:x,sortQuery:e,setSortQuery:t},x.id))})})}var ht=te(Tt);
