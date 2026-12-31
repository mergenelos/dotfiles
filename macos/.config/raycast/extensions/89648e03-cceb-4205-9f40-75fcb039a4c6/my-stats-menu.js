"use strict";var Ae=Object.create;var w=Object.defineProperty;var Pe=Object.getOwnPropertyDescriptor;var Ee=Object.getOwnPropertyNames;var Ce=Object.getPrototypeOf,De=Object.prototype.hasOwnProperty;var _e=(a,o)=>{for(var e in o)w(a,e,{get:o[e],enumerable:!0})},k=(a,o,e,t)=>{if(o&&typeof o=="object"||typeof o=="function")for(let n of Ee(o))!De.call(a,n)&&n!==e&&w(a,n,{get:()=>o[n],enumerable:!(t=Pe(o,n))||t.enumerable});return a};var z=(a,o,e)=>(e=a!=null?Ae(Ce(a)):{},k(o||!a||!a.__esModule?w(e,"default",{value:a,enumerable:!0}):e,a)),Ue=a=>k(w({},"__esModule",{value:!0}),a);var Kt={};_e(Kt,{default:()=>Wt});module.exports=Ue(Kt);var u=require("@raycast/api"),Re=require("date-fns");var d=require("@raycast/api"),G=z(require("react")),E=require("react/jsx-runtime");function fe(a,o=100){return a.length>o?a.slice(0,o)+" ...":a}function H(a){let o=a.error,e=()=>{(0,d.launchCommand)({name:d.environment.commandName,type:d.LaunchType.UserInitiated})};return(0,E.jsx)(d.MenuBarExtra,{icon:a.icon,isLoading:a.isLoading,title:a.title,tooltip:a.tooltip,children:o?(0,E.jsx)(l,{title:`Error: ${o}`,icon:{source:d.Icon.Warning},onAction:e}):a.children})}function l(a){return(0,E.jsx)(d.MenuBarExtra.Item,{title:fe(a.title),icon:a.icon,subtitle:a.subtitle,shortcut:a.shortcut,onAction:a.onAction,tooltip:a.tooltip})}function xe(a,o){if(!o)return{shown:a,hidden:0};if(G.default.isValidElement(a))return{shown:[a],hidden:0};let e=a;if(!e||e.length<=0)return{shown:void 0,hidden:0};let t=o||10,n=e.slice(0,t),r=e.length-n.length;return{shown:n,hidden:r}}function Q(a,o){if(!(!a||a.length<=0))return a.join(o)}function A(a){let o=Q([a.title,a.subtitle].filter(r=>r)," "),{shown:e,hidden:t}=xe(a.children,a.maxChildren),n=e===void 0||e.length<=0;return(0,E.jsxs)(d.MenuBarExtra.Section,{title:o,children:[e,t>0&&a.moreElement&&a.moreElement(t),n&&a.emptyElement&&a.emptyElement]})}function _(a){let o=Q([a.title,a.subtitle].filter(e=>e)," ")||"";return(0,E.jsx)(d.MenuBarExtra.Submenu,{title:o,icon:a.icon,children:a.children})}function $(){return(0,E.jsx)(d.MenuBarExtra.Item,{title:"Configure Command",shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},icon:d.Icon.Gear,onAction:()=>(0,d.openCommandPreferences)()})}var i=z(require("graphql-tag")),f=i.default`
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
`,ve=i.default`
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
  ${f}
`,g=i.default`
  fragment UserFields on User {
    id
    avatarUrl
    name
    login
    isViewer
  }
`,x=i.default`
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
  ${g}
`,v=i.default`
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
  ${x}
  ${f}
  ${g}
`,Te=i.default`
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
  ${x}
  ${f}
  ${g}
`,W=i.default`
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
`,K=i.default`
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
`,Y=i.default`
  fragment RepositoryMentionFields on Repository {
    nameWithOwner
    description
    isPrivate
    isArchived
    owner {
      avatarUrl(size: 64)
    }
  }
`,he=i.default`
  fragment ProjectViewerFields on ProjectV2View {
    id
    name
    number
  }
`,J=i.default`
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
  ${x}
  ${he}
`,q=i.default`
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
  ${f}
  ${x}
  ${g}
`,we=i.default`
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
  ${f}
  ${x}
  ${g}
`,Be=i.default`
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
`,X=i.default`
  fragment CommitFields on Commit {
    authoredDate
    oid
    message
  }
`,V=i.default`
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
`,Oe=i.default`
  fragment ReleaseFields on Release {
    id
    description
    name
    publishedAt
    createdAt
    tagName
    url
  }
`,qe=i.default`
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
`,Ve=i.default`
  mutation createRef($input: CreateRefInput!) {
    createRef(input: $input) {
      clientMutationId
      ref {
        id
        name
      }
    }
  }
`,Le=i.default`
  mutation deleteLinkedBranch($input: DeleteLinkedBranchInput!) {
    deleteLinkedBranch(input: $input) {
      clientMutationId
    }
  }
`,Ne=i.default`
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
  ${ve}
`,je=i.default`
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
`,Fe=i.default`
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
  ${g}
`,ke=i.default`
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
`,ze=i.default`
  query issueDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...IssueDetailFields
    }
  }
  ${Te}
`,Ge=i.default`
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
  ${v}
`,He=i.default`
  query issueByNumber($owner: String!, $name: String!, $issueNumber: Int!) {
    repository(owner: $owner, name: $name) {
      issue(number: $issueNumber) {
        ...IssueFields
      }
    }
  }
  ${v}
`,Qe=i.default`
  mutation closeIssue($nodeId: ID!, $stateReason: IssueClosedStateReason!) {
    closeIssue(input: { issueId: $nodeId, stateReason: $stateReason }) {
      issue {
        id
      }
    }
  }
`,$e=i.default`
  mutation reopenIssue($nodeId: ID!) {
    reopenIssue(input: { issueId: $nodeId }) {
      issue {
        id
      }
    }
  }
`,We=i.default`
  mutation changeIssueAssignees($issueId: ID!, $assigneeIds: [ID!]) {
    updateIssue(input: { id: $issueId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,Ke=i.default`
  mutation changeIssueMilestone($issueId: ID!, $milestoneId: ID) {
    updateIssue(input: { id: $issueId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,Ye=i.default`
  mutation addIssueToProject($issueId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $issueId }) {
      clientMutationId
    }
  }
`,Je=i.default`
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
  ${v}
`,Xe=i.default`
  query searchIssueMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on Issue {
          ...IssueMentionFields
        }
      }
    }
  }
  ${W}
`,Ze=i.default`
  query searchPullRequestMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: ISSUE, first: $numberOfItems) {
      nodes {
        ... on PullRequest {
          ...PullRequestMentionFields
        }
      }
    }
  }
  ${K}
`,et=i.default`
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
  ${W}
  ${K}
`,tt=i.default`
  query searchRepositoryMentions($query: String!, $numberOfItems: Int!) {
    search(query: $query, type: REPOSITORY, first: $numberOfItems) {
      nodes {
        ... on Repository {
          ...RepositoryMentionFields
        }
      }
    }
  }
  ${Y}
`,at=i.default`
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
  ${Y}
`,rt=i.default`
  mutation changeProjectStatus($projectId: ID!, $closed: Boolean!) {
    updateProjectV2(input: { projectId: $projectId, closed: $closed }) {
      clientMutationId
    }
  }
`,nt=i.default`
  query projectDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...ProjectFields
    }
  }
  ${J}
`,ot=i.default`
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
  ${q}
`,it=i.default`
  query pullRequestDetails($nodeId: ID!) {
    node(id: $nodeId) {
      ...PullRequestDetailsFields
    }
  }
  ${we}
`,ut=i.default`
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
  ${g}
`,st=i.default`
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
`,pt=i.default`
  query pullRequestCommits($nodeId: ID!, $numberOfItems: Int!, $before: String) {
    node(id: $nodeId) {
      ...PullRequestCommitFields
    }
  }
  ${Be}
`,lt=i.default`
  mutation closePullRequest($nodeId: ID!) {
    closePullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,yt=i.default`
  mutation reopenPullRequest($nodeId: ID!) {
    reopenPullRequest(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,ct=i.default`
  mutation markPullRequestReadyForReview($nodeId: ID!) {
    markPullRequestReadyForReview(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,St=i.default`
  mutation addPullRequestReview($nodeId: ID!, $event: PullRequestReviewEvent, $body: String) {
    addPullRequestReview(input: { pullRequestId: $nodeId, event: $event, body: $body }) {
      pullRequestReview {
        id
      }
    }
  }
`,dt=i.default`
  mutation changePullRequestAssignees($pullRequestId: ID!, $assigneeIds: [ID!]) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, assigneeIds: $assigneeIds }) {
      clientMutationId
    }
  }
`,bt=i.default`
  mutation changePullRequestMilestone($pullRequestId: ID!, $milestoneId: ID) {
    updatePullRequest(input: { pullRequestId: $pullRequestId, milestoneId: $milestoneId }) {
      clientMutationId
    }
  }
`,It=i.default`
  mutation addPullRequestToProject($pullRequestId: ID!, $projectId: ID!) {
    addProjectV2ItemById(input: { projectId: $projectId, contentId: $pullRequestId }) {
      clientMutationId
    }
  }
`,Mt=i.default`
  mutation requestReview($pullRequestId: ID!, $collaboratorId: ID!) {
    requestReviews(input: { pullRequestId: $pullRequestId, userIds: [$collaboratorId], union: true }) {
      clientMutationId
    }
  }
`,gt=i.default`
  mutation mergePullRequest($nodeId: ID!, $method: PullRequestMergeMethod!) {
    mergePullRequest(input: { pullRequestId: $nodeId, mergeMethod: $method }) {
      pullRequest {
        nodeId: id
      }
    }
  }
`,mt=i.default`
  mutation addPullRequestToMergeQueue($nodeId: ID!) {
    enqueuePullRequest(input: { pullRequestId: $nodeId }) {
      __typename
    }
  }
`,Rt=i.default`
  mutation removePullRequestFromMergeQueue($nodeId: ID!) {
    dequeuePullRequest(input: { id: $nodeId }) {
      __typename
    }
  }
`,At=i.default`
  mutation enablePullRequestAutoMerge($nodeId: ID!, $mergeMethod: PullRequestMergeMethod) {
    enablePullRequestAutoMerge(input: { pullRequestId: $nodeId, mergeMethod: $mergeMethod }) {
      pullRequest {
        id
      }
    }
  }
`,Pt=i.default`
  mutation disablePullRequestAutoMerge($nodeId: ID!) {
    disablePullRequestAutoMerge(input: { pullRequestId: $nodeId }) {
      pullRequest {
        id
      }
    }
  }
`,Et=i.default`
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
`,Ct=i.default`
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
  ${q}
`,Dt=i.default`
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
  ${V}
`,_t=i.default`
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
  ${V}
`,Ut=i.default`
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
`,ft=i.default`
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
`,xt=i.default`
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
  ${X}
  ${g}
`,vt=i.default`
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
  ${X}
`,Tt=i.default`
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
  ${v}
`,ht=i.default`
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
  ${Oe}
`,wt=i.default`
  mutation addStar($repositoryId: ID!) {
    addStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Bt=i.default`
  mutation removeStar($repositoryId: ID!) {
    removeStar(input: { starrableId: $repositoryId }) {
      clientMutationId
    }
  }
`,Ot=i.default`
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
  ${V}
`,qt=i.default`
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
  ${g}
  ${J}
`,Vt=i.default`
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
  ${g}
`,Lt=i.default`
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
`,Nt=i.default`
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
  ${q}
  ${v}
`,jt=(a,o,e,t)=>a();function Z(a,o=jt){return{createLinkedBranch(e,t,n){return o(r=>a.request({document:qe,variables:e,requestHeaders:{...t,...r},signal:n}),"createLinkedBranch","mutation",e)},createRef(e,t,n){return o(r=>a.request({document:Ve,variables:e,requestHeaders:{...t,...r},signal:n}),"createRef","mutation",e)},deleteLinkedBranch(e,t,n){return o(r=>a.request({document:Le,variables:e,requestHeaders:{...t,...r},signal:n}),"deleteLinkedBranch","mutation",e)},searchDiscussions(e,t,n){return o(r=>a.request({document:Ne,variables:e,requestHeaders:{...t,...r},signal:n}),"searchDiscussions","query",e)},getGitHubDiscussionNumber(e,t,n){return o(r=>a.request({document:je,variables:e,requestHeaders:{...t,...r},signal:n}),"getGitHubDiscussionNumber","query",e)},repositoryCollaboratorsForIssues(e,t,n){return o(r=>a.request({document:Fe,variables:e,requestHeaders:{...t,...r},signal:n}),"repositoryCollaboratorsForIssues","query",e)},repositoryProjectsForIssues(e,t,n){return o(r=>a.request({document:ke,variables:e,requestHeaders:{...t,...r},signal:n}),"repositoryProjectsForIssues","query",e)},issueDetails(e,t,n){return o(r=>a.request({document:ze,variables:e,requestHeaders:{...t,...r},signal:n}),"issueDetails","query",e)},searchIssues(e,t,n){return o(r=>a.request({document:Ge,variables:e,requestHeaders:{...t,...r},signal:n}),"searchIssues","query",e)},issueByNumber(e,t,n){return o(r=>a.request({document:He,variables:e,requestHeaders:{...t,...r},signal:n}),"issueByNumber","query",e)},closeIssue(e,t,n){return o(r=>a.request({document:Qe,variables:e,requestHeaders:{...t,...r},signal:n}),"closeIssue","mutation",e)},reopenIssue(e,t,n){return o(r=>a.request({document:$e,variables:e,requestHeaders:{...t,...r},signal:n}),"reopenIssue","mutation",e)},changeIssueAssignees(e,t,n){return o(r=>a.request({document:We,variables:e,requestHeaders:{...t,...r},signal:n}),"changeIssueAssignees","mutation",e)},changeIssueMilestone(e,t,n){return o(r=>a.request({document:Ke,variables:e,requestHeaders:{...t,...r},signal:n}),"changeIssueMilestone","mutation",e)},addIssueToProject(e,t,n){return o(r=>a.request({document:Ye,variables:e,requestHeaders:{...t,...r},signal:n}),"addIssueToProject","mutation",e)},createIssue(e,t,n){return o(r=>a.request({document:Je,variables:e,requestHeaders:{...t,...r},signal:n}),"createIssue","mutation",e)},searchIssueMentions(e,t,n){return o(r=>a.request({document:Xe,variables:e,requestHeaders:{...t,...r},signal:n}),"searchIssueMentions","query",e)},searchPullRequestMentions(e,t,n){return o(r=>a.request({document:Ze,variables:e,requestHeaders:{...t,...r},signal:n}),"searchPullRequestMentions","query",e)},issueOrPullRequestMention(e,t,n){return o(r=>a.request({document:et,variables:e,requestHeaders:{...t,...r},signal:n}),"issueOrPullRequestMention","query",e)},searchRepositoryMentions(e,t,n){return o(r=>a.request({document:tt,variables:e,requestHeaders:{...t,...r},signal:n}),"searchRepositoryMentions","query",e)},viewerRepositoryMentions(e,t,n){return o(r=>a.request({document:at,variables:e,requestHeaders:{...t,...r},signal:n}),"viewerRepositoryMentions","query",e)},changeProjectStatus(e,t,n){return o(r=>a.request({document:rt,variables:e,requestHeaders:{...t,...r},signal:n}),"changeProjectStatus","mutation",e)},projectDetails(e,t,n){return o(r=>a.request({document:nt,variables:e,requestHeaders:{...t,...r},signal:n}),"projectDetails","query",e)},searchPullRequests(e,t,n){return o(r=>a.request({document:ot,variables:e,requestHeaders:{...t,...r},signal:n}),"searchPullRequests","query",e)},pullRequestDetails(e,t,n){return o(r=>a.request({document:it,variables:e,requestHeaders:{...t,...r},signal:n}),"pullRequestDetails","query",e)},repositoryCollaboratorsForPullRequests(e,t,n){return o(r=>a.request({document:ut,variables:e,requestHeaders:{...t,...r},signal:n}),"repositoryCollaboratorsForPullRequests","query",e)},repositoryProjectsForPullRequests(e,t,n){return o(r=>a.request({document:st,variables:e,requestHeaders:{...t,...r},signal:n}),"repositoryProjectsForPullRequests","query",e)},pullRequestCommits(e,t,n){return o(r=>a.request({document:pt,variables:e,requestHeaders:{...t,...r},signal:n}),"pullRequestCommits","query",e)},closePullRequest(e,t,n){return o(r=>a.request({document:lt,variables:e,requestHeaders:{...t,...r},signal:n}),"closePullRequest","mutation",e)},reopenPullRequest(e,t,n){return o(r=>a.request({document:yt,variables:e,requestHeaders:{...t,...r},signal:n}),"reopenPullRequest","mutation",e)},markPullRequestReadyForReview(e,t,n){return o(r=>a.request({document:ct,variables:e,requestHeaders:{...t,...r},signal:n}),"markPullRequestReadyForReview","mutation",e)},addPullRequestReview(e,t,n){return o(r=>a.request({document:St,variables:e,requestHeaders:{...t,...r},signal:n}),"addPullRequestReview","mutation",e)},changePullRequestAssignees(e,t,n){return o(r=>a.request({document:dt,variables:e,requestHeaders:{...t,...r},signal:n}),"changePullRequestAssignees","mutation",e)},changePullRequestMilestone(e,t,n){return o(r=>a.request({document:bt,variables:e,requestHeaders:{...t,...r},signal:n}),"changePullRequestMilestone","mutation",e)},addPullRequestToProject(e,t,n){return o(r=>a.request({document:It,variables:e,requestHeaders:{...t,...r},signal:n}),"addPullRequestToProject","mutation",e)},requestReview(e,t,n){return o(r=>a.request({document:Mt,variables:e,requestHeaders:{...t,...r},signal:n}),"requestReview","mutation",e)},mergePullRequest(e,t,n){return o(r=>a.request({document:gt,variables:e,requestHeaders:{...t,...r},signal:n}),"mergePullRequest","mutation",e)},addPullRequestToMergeQueue(e,t,n){return o(r=>a.request({document:mt,variables:e,requestHeaders:{...t,...r},signal:n}),"addPullRequestToMergeQueue","mutation",e)},removePullRequestFromMergeQueue(e,t,n){return o(r=>a.request({document:Rt,variables:e,requestHeaders:{...t,...r},signal:n}),"removePullRequestFromMergeQueue","mutation",e)},enablePullRequestAutoMerge(e,t,n){return o(r=>a.request({document:At,variables:e,requestHeaders:{...t,...r},signal:n}),"enablePullRequestAutoMerge","mutation",e)},disablePullRequestAutoMerge(e,t,n){return o(r=>a.request({document:Pt,variables:e,requestHeaders:{...t,...r},signal:n}),"disablePullRequestAutoMerge","mutation",e)},createPullRequest(e,t,n){return o(r=>a.request({document:Et,variables:e,requestHeaders:{...t,...r},signal:n}),"createPullRequest","mutation",e)},initPullRequest(e,t,n){return o(r=>a.request({document:Ct,variables:e,requestHeaders:{...t,...r},signal:n}),"initPullRequest","mutation",e)},searchRepositories(e,t,n){return o(r=>a.request({document:Dt,variables:e,requestHeaders:{...t,...r},signal:n}),"searchRepositories","query",e)},myLatestRepositories(e,t,n){return o(r=>a.request({document:_t,variables:e,requestHeaders:{...t,...r},signal:n}),"myLatestRepositories","query",e)},milestonesForRepository(e,t,n){return o(r=>a.request({document:Ut,variables:e,requestHeaders:{...t,...r},signal:n}),"milestonesForRepository","query",e)},commentsForPullRequest(e,t,n){return o(r=>a.request({document:ft,variables:e,requestHeaders:{...t,...r},signal:n}),"commentsForPullRequest","query",e)},dataForRepository(e,t,n){return o(r=>a.request({document:xt,variables:e,requestHeaders:{...t,...r},signal:n}),"dataForRepository","query",e)},searchRepositoryBranches(e,t,n){return o(r=>a.request({document:vt,variables:e,requestHeaders:{...t,...r},signal:n}),"searchRepositoryBranches","query",e)},repositoryIssues(e,t,n){return o(r=>a.request({document:Tt,variables:e,requestHeaders:{...t,...r},signal:n}),"repositoryIssues","query",e)},repositoryReleases(e,t,n){return o(r=>a.request({document:ht,variables:e,requestHeaders:{...t,...r},signal:n}),"repositoryReleases","query",e)},addStar(e,t,n){return o(r=>a.request({document:wt,variables:e,requestHeaders:{...t,...r},signal:n}),"addStar","mutation",e)},removeStar(e,t,n){return o(r=>a.request({document:Bt,variables:e,requestHeaders:{...t,...r},signal:n}),"removeStar","mutation",e)},myStarredRepositories(e,t,n){return o(r=>a.request({document:Ot,variables:e,requestHeaders:{...t,...r},signal:n}),"myStarredRepositories","query",e)},getViewer(e,t,n){return o(r=>a.request({document:qt,variables:e,requestHeaders:{...t,...r},signal:n}),"getViewer","query",e)},getViewerStats(e,t,n){return o(r=>a.request({document:Vt,variables:e,requestHeaders:{...t,...r},signal:n}),"getViewerStats","query",e)},getViewerStatsDetails(e,t,n){return o(r=>a.request({document:Lt,variables:e,requestHeaders:{...t,...r},signal:n}),"getViewerStatsDetails","query",e)},widgetItem(e,t,n){return o(r=>a.request({document:Nt,variables:e,requestHeaders:{...t,...r},signal:n}),"widgetItem","query",e)}}}var ue=require("@raycast/utils");var ee=require("@octokit/rest"),te=require("@raycast/api"),ae=require("@raycast/utils"),re=require("graphql-request");var L=null,N=null,ne=null,Ft=(0,te.getPreferenceValues)();function kt({token:a,type:o}){let e=o==="personal"?`token ${a}`:`bearer ${a}`;ne=a,L=Z(new re.GraphQLClient("https://api.github.com/graphql",{headers:{authorization:e}})),N=new ee.Octokit({auth:a})}var oe=ae.OAuthService.github({personalAccessToken:Ft.personalAccessToken,scope:"notifications repo project read:org read:user read:packages",onAuthorize:kt});function ie(){if(!L||!N)throw new Error("GitHub clients not initialized");return{github:L,octokit:N,token:ne}}var se=(0,ue.withAccessToken)(oe);var F=require("@raycast/api"),T=require("@raycast/utils"),j=require("react"),ye="my-stats-menu:stars-snapshot";async function pe(){let a=await F.LocalStorage.getItem(ye);if(!a)return null;try{let o=JSON.parse(a);return typeof o=="object"&&o!=null?o:null}catch{return null}}async function B(a){await F.LocalStorage.setItem(ye,JSON.stringify(a))}function le(a){return a.reduce((o,e)=>(o[e.id]=e.stargazerCount,o),{})}function ce(a,o){let{data:e,revalidate:t}=(0,T.useCachedPromise)(async(c,S)=>{if(!S||!c||c.length===0)return{totalNewStars:0,perRepoNew:[]};let I=await pe();if(I===null)return await B(le(c)),{totalNewStars:0,perRepoNew:[]};let m=[],D=0,C={...I},P=!1;for(let y of c){let M=I[y.id];if(M===void 0){C[y.id]=y.stargazerCount,P=!0;continue}let R=y.stargazerCount-M;R>0?(m.push({id:y.id,nameWithOwner:y.nameWithOwner,url:y.url,delta:R,current:y.stargazerCount}),D+=R):R<0&&(C[y.id]=y.stargazerCount,P=!0)}return P&&await B(C),m.sort((y,M)=>M.delta-y.delta),{totalNewStars:D,perRepoNew:m}},[a,o],{execute:o,keepPreviousData:!0}),n=(0,j.useCallback)(async()=>{if(a)try{await B(le(a)),await t()}catch(c){await(0,T.showFailureToast)(c,{title:"Could not mark stars as seen"})}},[a,t]),r=(0,j.useCallback)(async c=>{if(a)try{let S=a.find(m=>m.id===c);if(!S)return;let I=await pe()??{};I[c]=S.stargazerCount,await B(I),await t()}catch(S){await(0,T.showFailureToast)(S,{title:"Could not mark repository as seen"})}},[a,t]);return{totalNewStars:e?.totalNewStars??0,perRepoNew:e?.perRepoNew??[],markRepoSeen:r,markAllSeen:n}}var Ie=require("node:crypto"),O=require("@raycast/api"),Me=require("@raycast/utils"),ge=require("react");var Se={"15m":900*1e3,"30m":1800*1e3,"1h":3600*1e3,"2h":7200*1e3},de="last-fetch-ms",be="last-result";function zt(a){return`my-stats-menu:${a?(0,Ie.createHash)("sha256").update(a).digest("hex").slice(0,12):"anonymous"}`}function me(){let{github:a,token:o}=ie(),{refreshFrequency:e}=(0,O.getPreferenceValues)(),t=(0,ge.useMemo)(()=>new O.Cache({namespace:zt(o)}),[o]),n=async()=>{let[{viewer:r,rateLimit:c},{viewer:S}]=await Promise.all([a.getViewerStats(),a.getViewerStatsDetails({repositoriesCount:100})]),I=S.ownedRepositories.nodes??[],m=I.reduce((s,U)=>s+(U?.stargazerCount??0),0),D=I.reduce((s,U)=>s+(U?.forkCount??0),0),C=r.ownedRepositories.totalCount>I.length,P=I.filter(s=>s!=null).map(s=>({id:s.id,nameWithOwner:s.nameWithOwner,url:s.url,stargazerCount:s.stargazerCount})),y=r.pullRequestsAuthored.totalCount,M=r.pullRequestsMerged.totalCount,R=y>0?Math.round(M/y*100):0,h={profile:{id:r.id,login:r.login,name:r.name,avatarUrl:r.avatarUrl,url:r.url,bio:r.bio,company:r.company,location:r.location,websiteUrl:r.websiteUrl,createdAt:r.createdAt},social:{followers:r.followers.totalCount,following:r.following.totalCount,starred:r.starredRepositories.totalCount,starsReceived:m,forksReceived:D,ownedReposPartial:C},activity:{prsAuthored:y,prsMerged:M,prsOpen:r.pullRequestsOpen.totalCount,mergeRate:R,issuesAuthored:r.issuesAuthored.totalCount,issuesOpen:r.issuesOpen.totalCount,commitsYear:r.contributionsCollection.totalCommitContributions},operational:{publicRepos:r.publicRepos.totalCount,ownedRepos:r.ownedRepositories.totalCount},organizations:S.organizations.nodes?.filter(s=>s!=null)??[],ownedReposBreakdown:P,recent:{pullRequests:(S.recentPullRequests.nodes??[]).filter(s=>s!=null),openPullRequests:(S.recentOpenPullRequests.nodes??[]).filter(s=>s!=null),issues:(S.recentIssues.nodes??[]).filter(s=>s!=null),openIssues:(S.recentOpenIssues.nodes??[]).filter(s=>s!=null)},rateLimit:c?{remaining:c.remaining,limit:c.limit,used:c.used,resetAt:c.resetAt}:null};return t.set(de,String(Date.now())),t.set(be,JSON.stringify(h)),h};return(0,Me.useCachedPromise)(async()=>{let r=Se[e??"30m"]??Se["30m"],c=t.get(de),S=t.get(be);if(c&&S){let I=parseInt(c,10);if(Number.isFinite(I)&&Date.now()-I<r)try{return JSON.parse(S)}catch{}}return n()})}var p=require("react/jsx-runtime");function b(a){return a.toLocaleString()}function Gt(a){let o=new Date(a);return Number.isNaN(o.getTime())?"soon":o.getTime()-Date.now()<=0?"now":`in ${(0,Re.formatDistanceToNowStrict)(o)}`}function Ht(a){switch(a){case"OPEN":return{source:"pull-request-open.svg",tintColor:u.Color.Green};case"MERGED":return{source:"pull-request-merged.svg",tintColor:u.Color.Purple};case"CLOSED":return{source:"pull-request-closed.svg",tintColor:u.Color.Red}}}function Qt(a){switch(a){case"OPEN":return{source:"issue-open.svg",tintColor:u.Color.Green};case"CLOSED":return{source:"issue-closed.svg",tintColor:u.Color.Red}}}function $t(){let{titleMetric:a,useAvatarAsIcon:o,notifyOnNewStars:e}=(0,u.getPreferenceValues)(),{data:t,isLoading:n,error:r}=me(),{totalNewStars:c,perRepoNew:S,markRepoSeen:I,markAllSeen:m}=ce(t?.ownedReposBreakdown,e),D=s=>{if(t)switch(s){case"followers":return t.social.followers;case"stars":return t.social.starsReceived;case"prsOpen":return t.activity.prsOpen;case"issuesOpen":return t.activity.issuesOpen;case"none":return}},C=(()=>{if(e&&c>0)return`\u2605+${c}`;let s=D(a);return s===void 0?void 0:b(s)})(),P=t?.profile.login,y=t?.profile.url??(P?`https://github.com/${P}`:"https://github.com"),M=(s,U)=>`https://github.com/search?type=${s}&q=${encodeURIComponent(U)}`,R="Aggregated over the top 100 owned repositories by stars",h=o&&t?.profile.avatarUrl?{source:t.profile.avatarUrl,mask:u.Image.Mask.Circle}:{source:"github.svg",tintColor:u.Color.PrimaryText};return(0,p.jsxs)(H,{title:C,icon:h,tooltip:t?.profile.name?`${t.profile.name} (@${t.profile.login})`:"GitHub Stats",isLoading:n,error:r?.message,children:[t&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(A,{children:(0,p.jsx)(l,{title:t.profile.name??t.profile.login,subtitle:`@${t.profile.login}`,icon:{source:t.profile.avatarUrl,mask:u.Image.Mask.Circle},tooltip:t.profile.bio??void 0,onAction:()=>(0,u.open)(y)})}),e&&S.length>0&&(0,p.jsxs)(A,{title:`What's New \xB7 +${c} \u2605`,children:[S.map(s=>(0,p.jsx)(l,{title:s.nameWithOwner,subtitle:`+${s.delta} \u2605 (now ${b(s.current)})`,icon:{source:u.Icon.Star,tintColor:u.Color.Yellow},onAction:async()=>{await(0,u.open)(`${s.url}/stargazers`),await I(s.id)}},s.id)),(0,p.jsx)(l,{title:"Mark All as Seen",icon:u.Icon.Check,shortcut:{macOS:{modifiers:["cmd"],key:"k"},Windows:{modifiers:["ctrl"],key:"k"}},onAction:m})]}),(0,p.jsxs)(A,{title:"Social",children:[(0,p.jsx)(l,{title:"Followers",subtitle:b(t.social.followers),icon:u.Icon.Person,onAction:()=>(0,u.open)(`${y}?tab=followers`)}),(0,p.jsx)(l,{title:"Following",subtitle:b(t.social.following),icon:u.Icon.PersonCircle,onAction:()=>(0,u.open)(`${y}?tab=following`)}),(0,p.jsx)(l,{title:"Stars Received",subtitle:t.social.ownedReposPartial?`${b(t.social.starsReceived)}+`:b(t.social.starsReceived),icon:u.Icon.Star,tooltip:t.social.ownedReposPartial?R:void 0,onAction:()=>(0,u.open)(`${y}?tab=repositories`)}),(0,p.jsx)(l,{title:"Starred Repositories",subtitle:b(t.social.starred),icon:u.Icon.Bookmark,onAction:()=>(0,u.open)(`${y}?tab=stars`)})]}),(0,p.jsxs)(A,{title:"Activity",children:[(0,p.jsxs)(_,{title:"PRs Authored",subtitle:b(t.activity.prsAuthored),icon:{source:"pull-request-open.svg",tintColor:u.Color.PrimaryText},children:[t.recent?.pullRequests&&t.recent.pullRequests.length>0?t.recent.pullRequests.map(s=>(0,p.jsx)(l,{title:`#${s.number} ${s.title}`,subtitle:s.repository.nameWithOwner,icon:Ht(s.state),onAction:()=>(0,u.open)(s.url)},s.id)):(0,p.jsx)(l,{title:"No recent pull requests",icon:u.Icon.Info}),(0,p.jsx)(l,{title:"View All Authored PRs",icon:u.Icon.MagnifyingGlass,onAction:()=>(0,u.open)(M("pullrequests",`is:pr author:${t.profile.login}`))})]}),(0,p.jsx)(l,{title:"PRs Merged",subtitle:`${b(t.activity.prsMerged)} (${t.activity.mergeRate}%)`,icon:{source:"pull-request-merged.svg",tintColor:u.Color.PrimaryText},tooltip:`${t.activity.mergeRate}% of authored PRs were merged`,onAction:()=>(0,u.open)(M("pullrequests",`is:pr is:merged author:${t.profile.login}`))}),(0,p.jsxs)(_,{title:"Issues Authored",subtitle:b(t.activity.issuesAuthored),icon:{source:"issue-open.svg",tintColor:u.Color.PrimaryText},children:[t.recent?.issues&&t.recent.issues.length>0?t.recent.issues.map(s=>(0,p.jsx)(l,{title:`#${s.number} ${s.title}`,subtitle:s.repository.nameWithOwner,icon:Qt(s.state),onAction:()=>(0,u.open)(s.url)},s.id)):(0,p.jsx)(l,{title:"No recent issues",icon:u.Icon.Info}),(0,p.jsx)(l,{title:"View All Authored Issues",icon:u.Icon.MagnifyingGlass,onAction:()=>(0,u.open)(M("issues",`is:issue author:${t.profile.login}`))})]}),(0,p.jsx)(l,{title:"Commits (last year)",subtitle:b(t.activity.commitsYear),icon:{source:"commit.svg",tintColor:u.Color.PrimaryText},onAction:()=>(0,u.open)(M("commits",`author:${t.profile.login}`))})]}),(0,p.jsxs)(A,{title:"Operational",children:[(0,p.jsx)(l,{title:"Public Repos",subtitle:b(t.operational.publicRepos),icon:u.Icon.Folder,onAction:()=>(0,u.open)(`${y}?tab=repositories`)}),(0,p.jsx)(l,{title:"Forks Received",subtitle:t.social.ownedReposPartial?`${b(t.social.forksReceived)}+`:b(t.social.forksReceived),icon:{source:"branch.svg",tintColor:u.Color.PrimaryText},tooltip:t.social.ownedReposPartial?R:void 0,onAction:()=>(0,u.open)(`${y}?tab=repositories`)}),(0,p.jsxs)(_,{title:"Open PRs",subtitle:b(t.activity.prsOpen),icon:{source:"pull-request-open.svg",tintColor:u.Color.Green},children:[t.recent?.openPullRequests&&t.recent.openPullRequests.length>0?t.recent.openPullRequests.map(s=>(0,p.jsx)(l,{title:`#${s.number} ${s.title}`,subtitle:s.repository.nameWithOwner,icon:{source:"pull-request-open.svg",tintColor:u.Color.Green},onAction:()=>(0,u.open)(s.url)},s.id)):(0,p.jsx)(l,{title:"No open pull requests",icon:u.Icon.Info}),(0,p.jsx)(l,{title:"View All Open PRs",icon:u.Icon.MagnifyingGlass,onAction:()=>(0,u.open)(M("pullrequests",`is:pr is:open author:${t.profile.login}`))})]}),(0,p.jsxs)(_,{title:"Open Issues",subtitle:b(t.activity.issuesOpen),icon:{source:"issue-open.svg",tintColor:u.Color.Green},children:[t.recent?.openIssues&&t.recent.openIssues.length>0?t.recent.openIssues.map(s=>(0,p.jsx)(l,{title:`#${s.number} ${s.title}`,subtitle:s.repository.nameWithOwner,icon:{source:"issue-open.svg",tintColor:u.Color.Green},onAction:()=>(0,u.open)(s.url)},s.id)):(0,p.jsx)(l,{title:"No open issues",icon:u.Icon.Info}),(0,p.jsx)(l,{title:"View All Open Issues",icon:u.Icon.MagnifyingGlass,onAction:()=>(0,u.open)(M("issues",`is:issue is:open author:${t.profile.login}`))})]})]}),t.organizations.length>0&&(0,p.jsx)(A,{title:"Organizations",children:t.organizations.map(s=>(0,p.jsxs)(_,{title:s.name??s.login,icon:{source:s.avatarUrl,mask:u.Image.Mask.Circle},children:[(0,p.jsx)(l,{title:"Open Profile",subtitle:`@${s.login}`,icon:u.Icon.Globe,onAction:()=>(0,u.open)(s.url)}),(0,p.jsx)(l,{title:"Repositories",icon:u.Icon.Folder,onAction:()=>(0,u.open)(`https://github.com/orgs/${s.login}/repositories`)}),(0,p.jsx)(l,{title:"People",icon:u.Icon.PersonCircle,onAction:()=>(0,u.open)(`https://github.com/orgs/${s.login}/people`)}),(0,p.jsx)(l,{title:"Projects",icon:u.Icon.Goal,onAction:()=>(0,u.open)(`https://github.com/orgs/${s.login}/projects`)})]},s.id))}),t.rateLimit&&(0,p.jsx)(A,{title:"API",children:(0,p.jsx)(l,{title:"Rate Limit",subtitle:`${b(t.rateLimit.remaining)} / ${b(t.rateLimit.limit)}`,icon:u.Icon.Gauge,tooltip:`Resets ${Gt(t.rateLimit.resetAt)}`,onAction:()=>(0,u.open)("https://docs.github.com/en/rest/rate-limit")})})]}),(0,p.jsxs)(A,{children:[(0,p.jsx)(l,{title:"Open Profile on GitHub",icon:u.Icon.Globe,shortcut:u.Keyboard.Shortcut.Common.Open,onAction:()=>(0,u.open)(y)}),(0,p.jsx)($,{})]})]})}var Wt=se($t);
